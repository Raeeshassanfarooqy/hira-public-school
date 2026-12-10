/**
 * Hira Public School — Google Sheets & Auto-Email Apps Script Webhook
 *
 * Setup:
 * 1. Create a Google Sheet with tabs named "Admissions" and "Contacts" (or any tab; auto-created).
 * 2. Open Extensions -> Apps Script, paste this script, and save.
 * 3. Deploy -> New deployment -> Web app:
 *    - Execute as: Me (hirapublicschool90@gmail.com)
 *    - Who has access: Anyone
 * 4. Copy the Web App URL into ADMISSION_WEBHOOK_URL in your environment variables.
 */

const SCHOOL_OFFICE_EMAIL = "hirapublicschool90@gmail.com";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const isContact = data.type === "contact_message";
    const sheetName = isContact ? "Contacts" : "Admissions";
    let sheet = ss.getSheetByName(sheetName);

    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
    }

    if (sheet.getLastRow() === 0) {
      if (isContact) {
        sheet.appendRow([
          "Submitted At",
          "Reference ID",
          "Name",
          "Phone",
          "Email",
          "Subject",
          "Message",
        ]);
      } else {
        sheet.appendRow([
          "Submitted At",
          "Reference ID",
          "Enquiry Type",
          "Academic Year",
          "Grade",
          "Student Name",
          "Date of Birth",
          "Parent / Guardian Name",
          "Phone / WhatsApp",
          "Parent Email",
          "Village / Address",
          "Notes",
        ]);
      }
    }

    if (isContact) {
      sheet.appendRow([
        data.receivedAt || new Date().toISOString(),
        data.referenceId || "",
        data.name || "",
        data.phone || "",
        data.email || "",
        data.subject || "",
        data.message || "",
      ]);
    } else {
      sheet.appendRow([
        data.receivedAt || new Date().toISOString(),
        data.referenceId || "",
        data.enquiryType || "Admission Enquiry",
        data.academicYear || "",
        data.grade || "",
        data.studentName || "",
        data.dob || "",
        data.parentName || "",
        data.phone || "",
        data.email || "",
        data.city || "",
        data.message || "",
      ]);
    }

    let officeEmailSent = Boolean(data.officeEmailSent);
    let applicantEmailSent = Boolean(data.applicantEmailSent);
    const targetOffice = data.officeEmail || SCHOOL_OFFICE_EMAIL;

    // Email filled admission form to Hira Public School email if not already sent by SMTP/Resend
    if (!officeEmailSent && !isContact) {
      const subject = `[${data.referenceId}] ${data.enquiryType || "Admission Enquiry"} — ${data.studentName} (${data.grade})`;
      const body = [
        "Hira Public School — Filled Admission Enquiry Form",
        "--------------------------------------------------",
        "Reference ID: " + data.referenceId,
        "Academic Year: " + data.academicYear,
        "Grade Applying For: " + data.grade,
        "Student Name: " + data.studentName,
        "Date of Birth: " + data.dob,
        "Parent / Guardian: " + data.parentName,
        "Phone / WhatsApp: " + data.phone,
        "Parent Email: " + (data.email || "Not provided"),
        "Address: " + data.city,
        "Message / Transport Note: " + (data.message || "None"),
        "Submitted At: " + data.receivedAt,
      ].join("\n");

      MailApp.sendEmail({
        to: targetOffice,
        replyTo: data.email || targetOffice,
        subject: subject,
        body: body,
      });
      officeEmailSent = true;
    }

    // Instant auto-reply confirmation to Parent Email if provided and not already sent
    if (!applicantEmailSent && data.email && !isContact) {
      const replySubject = `Application Received — Hira Public School (${data.referenceId})`;
      const replyBody = [
        `Assalamu Alaikum / Dear ${data.parentName},`,
        "",
        `Thank you for submitting an admission enquiry for ${data.studentName} (${data.grade}, ${data.academicYear}) at Hira Public School, Dhantola, Islampur.`,
        "",
        `Your Reference ID: ${data.referenceId}`,
        "",
        `Our admissions desk will contact you shortly on ${data.phone} to schedule a campus tour and document verification.`,
        "",
        "Helplines: Office: +91 81578 06792 | School Phone: +91 98834 11597",
        `Email: ${targetOffice}`,
        "Address: Haji Nagar, Mir Basti, Dhantola, Near Iwa Chowk, Islampur, West Bengal",
      ].join("\n");

      MailApp.sendEmail({
        to: data.email,
        replyTo: targetOffice,
        subject: replySubject,
        body: replyBody,
      });
      applicantEmailSent = true;
    }

    return ContentService.createTextOutput(
      JSON.stringify({
        ok: true,
        sheetSaved: true,
        officeEmailSent: officeEmailSent,
        applicantEmailSent: applicantEmailSent,
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
