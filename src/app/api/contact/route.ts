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

    const webhookUrl = process.env.ADMISSION_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      }).catch(() => null);
    }

    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "Hira Public School <onboarding@resend.dev>";

    if (resendKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [officeEmail],
          reply_to: senderEmail || undefined,
          subject: `[${referenceId}] ${record.subject} — ${record.name}`,
          text: [
            `New Website Contact Message`,
            `Reference ID: ${referenceId}`,
            `Name: ${record.name}`,
            `Phone: ${record.phone}`,
            `Email: ${record.email || "Not provided"}`,
            `Subject: ${record.subject}`,
            `Message: ${record.message}`,
            `Submitted At: ${receivedAt}`,
          ].join("\n"),
        }),
      }).catch(() => null);

      if (senderEmail) {
        await fetch("https://api.resend.com/emails", {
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
              `Helplines: +91 73563 54353 / +91 99475 65954`,
              `Email: ${officeEmail}`,
            ].join("\n"),
          }),
        }).catch(() => null);
      }
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      receivedAt,
      message: "Thank you for contacting Hira Public School. Our office will respond soon.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to submit contact request." },
      { status: 400 }
    );
  }
}
