import { NextResponse } from "next/server";

const DEFAULT_OFFICE_EMAIL = "hirapublicschool90@gmail.com";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name || !body.phone || !body.message) {
      return NextResponse.json(
        { error: "Name, phone number, and message are required." },
        { status: 400 }
      );
    }

    const cleanPhone = String(body.phone).replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit phone number." },
        { status: 400 }
      );
    }

    const referenceId = `MSG-${Math.floor(10000 + Math.random() * 90000)}`;
    const receivedAt = new Date().toISOString();
    const officeEmail = process.env.ADMISSION_NOTIFY_EMAIL || DEFAULT_OFFICE_EMAIL;
    const senderEmail = String(body.email || "").trim();

    const record = {
      type: "contact_message",
      referenceId,
      receivedAt,
      name: String(body.name).trim(),
      phone: String(body.phone).trim(),
      email: senderEmail,
      subject: String(body.subject || "General Enquiry"),
      message: String(body.message).trim(),
      officeEmail,
      sendApplicantConfirmation: Boolean(senderEmail),
    };

    let officeEmailSent = false;
    let applicantEmailSent = false;
    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "Hira Public School <onboarding@resend.dev>";

    if (resendKey) {
      // 1. Instant Alert to Hira Public School Office (hirapublicschool90@gmail.com)
      try {
        const officeRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [officeEmail],
            reply_to: senderEmail || officeEmail,
            subject: `[${referenceId}] ${record.subject} — ${record.name}`,
            text: [
              `New Website Contact Message`,
              `Reference ID: ${referenceId}`,
              `Name: ${record.name}`,
              `Phone: ${record.phone}`,
              `Email: ${record.email || "Not provided"}`,
              `Subject: ${record.subject}`,
              `Message: ${record.message}`,
              `Office Email: ${officeEmail}`,
              `Submitted At: ${receivedAt}`,
            ].join("\n"),
            html: `
              <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden">
                <div style="background:#0F2942;color:#ffffff;padding:18px 24px;border-bottom:4px solid #D4AF37">
                  <h2 style="margin:0;font-size:18px">Hira Public School — Contact Message</h2>
                  <p style="margin:4px 0 0;font-size:13px;color:#D4AF37">Reference: ${referenceId} · ${officeEmail}</p>
                </div>
                <div style="padding:20px 24px;color:#1E293B;font-size:14px;line-height:1.6">
                  <table style="width:100%;border-collapse:collapse">
                    <tr><td style="padding:6px 0;font-weight:bold;width:140px">Name:</td><td>${record.name}</td></tr>
                    <tr><td style="padding:6px 0;font-weight:bold">Phone:</td><td>${record.phone}</td></tr>
                    <tr><td style="padding:6px 0;font-weight:bold">Email:</td><td>${record.email || "Not provided"}</td></tr>
                    <tr><td style="padding:6px 0;font-weight:bold">Subject:</td><td>${record.subject}</td></tr>
                    <tr><td style="padding:6px 0;font-weight:bold">Message:</td><td>${record.message}</td></tr>
                  </table>
                </div>
              </div>
            `,
          }),
        });
        officeEmailSent = officeRes.ok;
      } catch {
        officeEmailSent = false;
      }

      // 2. Instant Confirmation to Sender (if email provided)
      if (senderEmail) {
        try {
          const senderRes = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${resendKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from: fromEmail,
              to: [senderEmail],
              reply_to: officeEmail,
              subject: `Message Received — Hira Public School (${referenceId})`,
              text: [
                `Dear ${record.name},`,
                ``,
                `Thank you for contacting Hira Public School, Dhantola, Islampur.`,
                `Your reference ID is ${referenceId}. Our school office will respond shortly.`,
                ``,
                `Helplines: Office: +91 81578 06792 / School Phone: +91 98834 11597`,
                `Email: ${officeEmail}`,
              ].join("\n"),
              html: `
                <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden">
                  <div style="background:#0F2942;color:#ffffff;padding:20px 24px;border-bottom:4px solid #D4AF37">
                    <h2 style="margin:0;font-size:20px">Hira Public School</h2>
                    <p style="margin:4px 0 0;font-size:13px;color:#D4AF37">Dhantola, Islampur, West Bengal · English Medium</p>
                  </div>
                  <div style="padding:24px;color:#1E293B;font-size:14px;line-height:1.6">
                    <p>Dear <strong>${record.name}</strong>,</p>
                    <p>Thank you for contacting <strong>Hira Public School</strong>. Your message regarding <strong>${record.subject}</strong> has been received (Reference ID: <strong>${referenceId}</strong>).</p>
                    <p>Our school office team will respond shortly.</p>
                    <p style="margin-top:18px;font-size:13px;color:#475569">
                      <strong>Helplines:</strong> Office: +91 81578 06792 · School Phone: +91 98834 11597<br/>
                      <strong>Email:</strong> ${officeEmail}
                    </p>
                  </div>
                </div>
              `,
            }),
          });
          applicantEmailSent = senderRes.ok;
        } catch {
          applicantEmailSent = false;
        }
      }
    }

    let sheetSaved = false;
    const webhookUrl = process.env.ADMISSION_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        const hookRes = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...record,
            officeEmailSent,
            applicantEmailSent,
          }),
        });
        sheetSaved = hookRes.ok;
      } catch {
        sheetSaved = false;
      }
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      receivedAt,
      officeEmail,
      notifications: {
        sheetSaved,
        officeEmailSent,
        applicantEmailSent,
      },
      message: "Thank you for contacting Hira Public School. Our office will respond soon.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to submit contact request." },
      { status: 400 }
    );
  }
}
