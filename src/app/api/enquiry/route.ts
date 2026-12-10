import { NextResponse } from "next/server";

const DEFAULT_OFFICE_EMAIL = "hirapublicschool90@gmail.com";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

async function sendResendEmail(payload: {
  apiKey: string;
  from: string;
  to: string[];
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}): Promise<boolean> {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${payload.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: payload.from,
        to: payload.to,
        reply_to: payload.replyTo,
        subject: payload.subject,
        text: payload.text,
        html: payload.html,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const required = [
      "academicYear",
      "grade",
      "studentName",
      "dob",
      "parentName",
      "phone",
      "city",
    ];
    for (const field of required) {
      if (!body[field] || String(body[field]).trim().length === 0) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    const cleanPhone = String(body.phone).replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      return NextResponse.json(
        { error: "Please provide a valid 10-digit phone number." },
        { status: 400 }
      );
    }

    const applicantEmail = String(body.email || "").trim();
    if (applicantEmail && !isValidEmail(applicantEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address or leave it blank." },
        { status: 400 }
      );
    }

    const referenceId = `HPS-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    const receivedAt = new Date().toISOString();
    const officeEmail = process.env.ADMISSION_NOTIFY_EMAIL || DEFAULT_OFFICE_EMAIL;

    const record = {
      type: "admission_enquiry",
      referenceId,
      receivedAt,
      enquiryType: String(body.enquiryType || "Admission Enquiry"),
      academicYear: String(body.academicYear),
      grade: String(body.grade),
      studentName: String(body.studentName).trim(),
      dob: String(body.dob),
      parentName: String(body.parentName).trim(),
      phone: String(body.phone).trim(),
      email: applicantEmail,
      city: String(body.city).trim(),
      message: String(body.message || "").trim(),
      officeEmail,
      sendApplicantConfirmation: Boolean(applicantEmail),
    };

    let officeEmailSent = false;
    let applicantEmailSent = false;
    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "Hira Public School <onboarding@resend.dev>";

    if (resendKey) {
      // 1. Instant Alert to Hira Public School Office (hirapublicschool90@gmail.com)
      officeEmailSent = await sendResendEmail({
        apiKey: resendKey,
        from: fromEmail,
        to: [officeEmail],
        replyTo: applicantEmail || officeEmail,
        subject: `[${referenceId}] ${record.enquiryType} — ${record.studentName} (${record.grade})`,
        text: [
          `New ${record.enquiryType} Received`,
          `Reference ID: ${referenceId}`,
          `Academic Year: ${record.academicYear}`,
          `Grade Applying For: ${record.grade}`,
          `Student Name: ${record.studentName}`,
          `Date of Birth: ${record.dob}`,
          `Parent / Guardian: ${record.parentName}`,
          `Phone / WhatsApp: ${record.phone}`,
          `Parent Email: ${record.email || "Not provided"}`,
          `City / Address: ${record.city}`,
          `Message: ${record.message || "None"}`,
          `Office Email: ${officeEmail}`,
          `Submitted At: ${receivedAt}`,
        ].join("\n"),
        html: `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden">
            <div style="background:#0F2942;color:#ffffff;padding:18px 24px;border-bottom:4px solid #D4AF37">
              <h2 style="margin:0;font-size:18px">Hira Public School — New ${record.enquiryType}</h2>
              <p style="margin:4px 0 0;font-size:13px;color:#D4AF37">Reference: ${referenceId} · ${officeEmail}</p>
            </div>
            <div style="padding:20px 24px;color:#1E293B;font-size:14px;line-height:1.6">
              <table style="width:100%;border-collapse:collapse">
                <tr><td style="padding:6px 0;font-weight:bold;width:160px">Academic Year:</td><td>${record.academicYear}</td></tr>
                <tr><td style="padding:6px 0;font-weight:bold">Grade:</td><td>${record.grade}</td></tr>
                <tr><td style="padding:6px 0;font-weight:bold">Student Name:</td><td>${record.studentName}</td></tr>
                <tr><td style="padding:6px 0;font-weight:bold">Date of Birth:</td><td>${record.dob}</td></tr>
                <tr><td style="padding:6px 0;font-weight:bold">Parent / Guardian:</td><td>${record.parentName}</td></tr>
                <tr><td style="padding:6px 0;font-weight:bold">Phone / WhatsApp:</td><td>${record.phone}</td></tr>
                <tr><td style="padding:6px 0;font-weight:bold">Parent Email:</td><td>${record.email || "Not provided"}</td></tr>
                <tr><td style="padding:6px 0;font-weight:bold">Address:</td><td>${record.city}</td></tr>
                <tr><td style="padding:6px 0;font-weight:bold">Notes:</td><td>${record.message || "—"}</td></tr>
              </table>
            </div>
          </div>
        `,
      });

      // 2. Instant "Applied" Confirmation Email to Parent/Applicant (if email provided)
      if (applicantEmail) {
        applicantEmailSent = await sendResendEmail({
          apiKey: resendKey,
          from: fromEmail,
          to: [applicantEmail],
          replyTo: officeEmail,
          subject: `Application Received — Hira Public School (${referenceId})`,
          text: [
            `Assalamu Alaikum / Dear ${record.parentName},`,
            ``,
            `Thank you for submitting an ${record.enquiryType} for ${record.studentName} (${record.grade}, Academic Year ${record.academicYear}) at Hira Public School, Dhantola, Islampur.`,
            ``,
            `Your Application Reference ID: ${referenceId}`,
            ``,
            `Our admission office will review your enquiry and reach out to you shortly on ${record.phone} to schedule a campus tour and student interaction.`,
            ``,
            `Need urgent assistance? Call +91 81578 06792 / +91 98834 11597 or email ${officeEmail}.`,
            ``,
            `Warm regards,`,
            `Admissions Office`,
            `Hira Public School, Haji Nagar, Mir Basti, Dhantola, Islampur, West Bengal`,
          ].join("\n"),
          html: `
            <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden">
              <div style="background:#0F2942;color:#ffffff;padding:20px 24px;border-bottom:4px solid #D4AF37">
                <h2 style="margin:0;font-size:20px">Hira Public School</h2>
                <p style="margin:4px 0 0;font-size:13px;color:#D4AF37">Dhantola, Islampur, West Bengal · English Medium</p>
              </div>
              <div style="padding:24px;color:#1E293B;font-size:14px;line-height:1.6">
                <p>Dear <strong>${record.parentName}</strong>,</p>
                <p>Thank you for applying to <strong>Hira Public School</strong>. We have received your <strong>${record.enquiryType}</strong> for <strong>${record.studentName}</strong>.</p>
                <div style="background:#EBF7F0;border-left:4px solid #1B6B3A;padding:12px 16px;margin:16px 0;border-radius:4px">
                  <p style="margin:0;font-size:13px;color:#14532D"><strong>Reference ID:</strong> ${referenceId}</p>
                  <p style="margin:4px 0 0;font-size:13px;color:#14532D"><strong>Grade:</strong> ${record.grade} (${record.academicYear})</p>
                </div>
                <p>Our admission team will contact you shortly on <strong>${record.phone}</strong> to guide you through the campus visit and document verification steps.</p>
                <p style="margin-top:18px;font-size:13px;color:#475569">
                  <strong>Helplines:</strong> Office: +91 81578 06792 · School Phone: +91 98834 11597<br/>
                  <strong>Email:</strong> ${officeEmail}<br/>
                  <strong>Address:</strong> Haji Nagar, Mir Basti, Dhantola, Islampur, Uttar Dinajpur, West Bengal
                </p>
              </div>
            </div>
          `,
        });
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
      message:
        "Admission enquiry recorded. Our school admission desk will contact you shortly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process admission enquiry right now." },
      { status: 400 }
    );
  }
}
