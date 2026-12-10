import crypto from "crypto";
import fs from "fs/promises";
import nodemailer from "nodemailer";

export function escapeHtml(input: string): string {
  return String(input)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export interface EmailMessagePayload {
  to: string[];
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}

export async function sendEmailViaConfiguredTransport(
  payload: EmailMessagePayload
): Promise<boolean> {
  // 1. Direct SMTP (supports Gmail App Password for hirapublicschool90@gmail.com or custom SMTP)
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost =
    process.env.SMTP_HOST ||
    (smtpUser && smtpUser.toLowerCase().includes("@gmail.com")
      ? "smtp.gmail.com"
      : undefined);

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const port = Number(process.env.SMTP_PORT || 465);
      const secure = process.env.SMTP_SECURE
        ? process.env.SMTP_SECURE === "true"
        : port === 465;

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const fromAddress =
        process.env.SMTP_FROM || `Hira Public School <${smtpUser}>`;

      await transporter.sendMail({
        from: fromAddress,
        to: payload.to.join(", "),
        replyTo: payload.replyTo,
        subject: payload.subject,
        text: payload.text,
        html: payload.html,
      });
      return true;
    } catch {
      // Fall through to Resend if configured
    }
  }

  // 2. Resend HTTPS API
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      "Hira Public School <onboarding@resend.dev>";
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: payload.to,
          reply_to: payload.replyTo,
          subject: payload.subject,
          text: payload.text,
          html: payload.html,
        }),
      });
      if (res.ok) return true;
    } catch {
      return false;
    }
  }

  return false;
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getGoogleServiceAccountToken(
  clientEmail: string,
  privateKeyRaw: string
): Promise<string | null> {
  try {
    const privateKey = privateKeyRaw.replace(/\\n/g, "\n");
    const now = Math.floor(Date.now() / 1000);
    const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
    const claimSet = base64UrlEncode(
      JSON.stringify({
        iss: clientEmail,
        scope: "https://www.googleapis.com/auth/spreadsheets",
        aud: "https://oauth2.googleapis.com/token",
        exp: now + 3600,
        iat: now,
      })
    );

    const unsignedToken = `${header}.${claimSet}`;
    const signer = crypto.createSign("RSA-SHA256");
    signer.update(unsignedToken);
    signer.end();
    const signature = base64UrlEncode(signer.sign(privateKey));
    const assertion = `${unsignedToken}.${signature}`;

    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion,
      }),
    });

    if (!tokenRes.ok) return null;
    const tokenData = (await tokenRes.json()) as { access_token?: string };
    return tokenData.access_token || null;
  } catch {
    return null;
  }
}

export async function appendRowToGoogleSheets(
  values: (string | number | boolean)[]
): Promise<boolean> {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY;

  if (!spreadsheetId || !clientEmail || !privateKey) {
    return false;
  }

  const accessToken = await getGoogleServiceAccountToken(
    clientEmail,
    privateKey
  );
  if (!accessToken) return false;

  const sheetTab = process.env.GOOGLE_SHEETS_TAB_NAME || "Admissions";
  const range = encodeURIComponent(`${sheetTab}!A:Z`);

  try {
    const res = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          majorDimension: "ROWS",
          values: [values],
        }),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

export async function postToAppsScriptWebhook(
  payload: Record<string, unknown>
): Promise<{
  ok: boolean;
  sheetSaved?: boolean;
  officeEmailSent?: boolean;
  applicantEmailSent?: boolean;
}> {
  const webhookUrl = process.env.ADMISSION_WEBHOOK_URL;
  if (!webhookUrl) return { ok: false };

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) return { ok: false };

    try {
      const json = (await res.json()) as {
        ok?: boolean;
        sheetSaved?: boolean;
        officeEmailSent?: boolean;
        applicantEmailSent?: boolean;
      };
      return {
        ok: json.ok !== false,
        sheetSaved: json.sheetSaved ?? true,
        officeEmailSent: Boolean(json.officeEmailSent),
        applicantEmailSent: Boolean(json.applicantEmailSent),
      };
    } catch {
      return { ok: true, sheetSaved: true };
    }
  } catch {
    return { ok: false };
  }
}

export async function recordLocalBackup(record: Record<string, unknown>) {
  try {
    await fs.appendFile(
      "/tmp/hira-admissions-records.jsonl",
      `${JSON.stringify(record)}\n`,
      "utf8"
    );
  } catch {
    // Non-blocking backup
  }
}
