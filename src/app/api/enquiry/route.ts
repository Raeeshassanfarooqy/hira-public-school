import { NextResponse } from "next/server";
import {
  appendRowToGoogleSheets,
  escapeHtml,
  postToAppsScriptWebhook,
  recordLocalBackup,
  sendEmailViaConfiguredTransport,
} from "@/lib/admissions-delivery";

const DEFAULT_OFFICE_EMAIL = "hirapublicschool90@gmail.com";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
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

    // 1. Send filled admission form email to Hira Public School office (hirapublicschool90@gmail.com)
    let officeEmailSent = await sendEmailViaConfiguredTransport({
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
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #D6E4F5;border-radius:10px;overflow:hidden">
          <div style="background:#0011C4;color:#ffffff;padding:18px 24px;border-bottom:4px solid #FDD635">
            <h2 style="margin:0;font-size:18px">Hira Public School — Filled ${escapeHtml(record.enquiryType)}</h2>
            <p style="margin:4px 0 0;font-size:13px;color:#FDD635">Reference: ${escapeHtml(referenceId)} · ${escapeHtml(officeEmail)}</p>
          </div>
          <div style="padding:20px 24px;color:#333542;font-size:14px;line-height:1.6">
            <table style="width:100%;border-collapse:collapse">
              <tr><td style="padding:6px 0;font-weight:bold;width:165px">Academic Year:</td><td>${escapeHtml(record.academicYear)}</td></tr>
              <tr><td style="padding:6px 0;font-weight:bold">Grade Applying For:</td><td>${escapeHtml(record.grade)}</td></tr>
              <tr><td style="padding:6px 0;font-weight:bold">Student Name:</td><td>${escapeHtml(record.studentName)}</td></tr>
              <tr><td style="padding:6px 0;font-weight:bold">Date of Birth:</td><td>${escapeHtml(record.dob)}</td></tr>
              <tr><td style="padding:6px 0;font-weight:bold">Parent / Guardian:</td><td>${escapeHtml(record.parentName)}</td></tr>
              <tr><td style="padding:6px 0;font-weight:bold">Phone / WhatsApp:</td><td>${escapeHtml(record.phone)}</td></tr>
              <tr><td style="padding:6px 0;font-weight:bold">Parent Email:</td><td>${escapeHtml(record.email || "Not provided")}</td></tr>
              <tr><td style="padding:6px 0;font-weight:bold">Village / Address:</td><td>${escapeHtml(record.city)}</td></tr>
              <tr><td style="padding:6px 0;font-weight:bold">Notes / Transport:</td><td>${escapeHtml(record.message || "—")}</td></tr>
              <tr><td style="padding:6px 0;font-weight:bold">Submitted At:</td><td>${escapeHtml(receivedAt)}</td></tr>
            </table>
          </div>
        </div>
      `,
    });

    // 2. Auto email reply to Parent/Applicant (when email is provided)
    let applicantEmailSent = false;
    if (applicantEmail) {
      applicantEmailSent = await sendEmailViaConfiguredTransport({
        to: [applicantEmail],
        replyTo: officeEmail,
        subject: `Application Received — Hira Public School (${referenceId})`,
        text: [
          `Assalamu Alaikum / Dear ${record.parentName},`,
          ``,
          `Thank you for submitting an ${record.enquiryType} for ${record.studentName} (${record.grade}, Academic Year ${record.academicYear}) at Hira Public School, Dhantola, Islampur.`,
          ``,
          `Your Application Reference ID: ${referenceId}`,
          `Student Name: ${record.studentName}`,
          `Class Applied: ${record.grade} (${record.academicYear})`,
          `Contact Phone: ${record.phone}`,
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
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #D6E4F5;border-radius:10px;overflow:hidden">
            <div style="background:#0011C4;color:#ffffff;padding:20px 24px;border-bottom:4px solid #FDD635">
              <h2 style="margin:0;font-size:20px">Hira Public School</h2>
              <p style="margin:4px 0 0;font-size:13px;color:#FDD635">Dhantola, Islampur, West Bengal · English Medium</p>
            </div>
            <div style="padding:24px;color:#333542;font-size:14px;line-height:1.6">
              <p>Assalamu Alaikum / Dear <strong>${escapeHtml(record.parentName)}</strong>,</p>
              <p>Thank you for applying to <strong>Hira Public School</strong>. We have received your <strong>${escapeHtml(record.enquiryType)}</strong> for <strong>${escapeHtml(record.studentName)}</strong>.</p>
              <div style="background:#F0F6FF;border-left:4px solid #0011C4;padding:12px 16px;margin:16px 0;border-radius:4px">
                <p style="margin:0;font-size:13px;color:#0011C4"><strong>Reference ID:</strong> ${escapeHtml(referenceId)}</p>
                <p style="margin:4px 0 0;font-size:13px;color:#333542"><strong>Student:</strong> ${escapeHtml(record.studentName)} · <strong>Grade:</strong> ${escapeHtml(record.grade)} (${escapeHtml(record.academicYear)})</p>
                <p style="margin:4px 0 0;font-size:13px;color:#333542"><strong>Phone:</strong> ${escapeHtml(record.phone)}</p>
              </div>
              <p>Our admission team will contact you shortly on <strong>${escapeHtml(record.phone)}</strong> to guide you through the campus visit and document verification steps.</p>
              <p style="margin-top:18px;font-size:13px;color:#5B6073">
                <strong>Helplines:</strong> Office: +91 81578 06792 · School Phone: +91 98834 11597<br/>
                <strong>Email:</strong> ${escapeHtml(officeEmail)}<br/>
                <strong>Address:</strong> Haji Nagar, Mir Basti, Dhantola, Islampur, Uttar Dinajpur, West Bengal
              </p>
            </div>
          </div>
        `,
      });
    }

    // 3. Save admission details to Google Sheet (Service Account API and/or Apps Script Webhook)
    let sheetSaved = await appendRowToGoogleSheets([
      receivedAt,
      referenceId,
      record.enquiryType,
      record.academicYear,
      record.grade,
      record.studentName,
      record.dob,
      record.parentName,
      record.phone,
      record.email,
      record.city,
      record.message,
    ]);

    const webhookResult = await postToAppsScriptWebhook({
      ...record,
      officeEmailSent,
      applicantEmailSent,
    });
    if (webhookResult.ok) {
      if (webhookResult.sheetSaved) sheetSaved = true;
      if (webhookResult.officeEmailSent) officeEmailSent = true;
      if (webhookResult.applicantEmailSent) applicantEmailSent = true;
    }

    await recordLocalBackup({
      ...record,
      sheetSaved,
      officeEmailSent,
      applicantEmailSent,
    });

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
