/**
 * Hira Public School — Google Sheets + Instant Email Webhook (Google Apps Script)
 *
 * Setup:
 * 1. Create a Google Sheet (e.g. "Hira Public School Admissions 2027").
 * 2. Open Extensions -> Apps Script, paste this entire file, and save.
 * 3. Click Deploy -> New deployment -> Type: Web app.
 *    - Execute as: Me (hirapublicschool90@gmail.com)
 *    - Who has access: Anyone
 * 4. Copy the Web App URL and add it to Vercel Environment Variables as:
 *    ADMISSION_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
 *
 * Note: Setting SEND_EMAIL_VIA_APPS_SCRIPT = true gives you free instant alerts
 * to hirapublicschool90@gmail.com AND instant applicant confirmation emails
 * directly from your Gmail account (up to 100 emails/day free), even without Resend.
 */

const SCHOOL_OFFICE_EMAIL = "hirapublicschool90@gmail.com";
const SEND_EMAIL_VIA_APPS_SCRIPT = true;

function getOrCreateSheet(ss, sheetName, headers) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const targetOfficeEmail = data.officeEmail || SCHOOL_OFFICE_EMAIL;

    if (data.type === "contact_message") {
      const sheet = getOrCreateSheet(ss, "Contact Messages", [
        "Submitted At",
        "Reference ID",
        "Name",
        "Phone",
        "Email",
        "Subject",
        "Message",
      ]);

      sheet.appendRow([
        data.receivedAt || new Date().toISOString(),
        data.referenceId || "",
        data.name || "",
        data.phone || "",
        data.email || "",
        data.subject || "",
        data.message || "",
      ]);

      if (SEND_EMAIL_VIA_APPS_SCRIPT) {
        if (!data.officeEmailSent) {
          MailApp.sendEmail({
            to: targetOfficeEmail,
            replyTo: data.email || targetOfficeEmail,
            subject: `[${data.referenceId}] ${data.subject} — ${data.name}`,
            body:
              `New Contact Message\n\n` +
              `Reference: ${data.referenceId}\n` +
              `Name: ${data.name}\n` +
              `Phone: ${data.phone}\n` +
              `Email: ${data.email || "Not provided"}\n` +
              `Subject: ${data.subject}\n\n` +
              `Message:\n${data.message}`,
          });
        }

        if (data.email && data.sendApplicantConfirmation && !data.applicantEmailSent) {
          MailApp.sendEmail({
            to: data.email,
            replyTo: targetOfficeEmail,
            subject: `Message Received — Hira Public School (${data.referenceId})`,
            body:
              `Dear ${data.name},\n\n` +
              `Thank you for contacting Hira Public School, Dhantola, Islampur.\n` +
              `Your reference ID is ${data.referenceId}. Our school office will respond shortly.\n\n` +
              `Helplines: +91 73563 54353 / +91 99475 65954\n` +
              `Email: ${targetOfficeEmail}`,
          });
        }
      }
    } else {
      const sheet = getOrCreateSheet(ss, "Admissions", [
        "Submitted At",
        "Reference ID",
        "Enquiry Type",
        "Academic Year",
        "Grade",
        "Student Name",
        "Date of Birth",
        "Parent / Guardian",
        "Phone / WhatsApp",
        "Parent Email",
        "City / Address",
        "Notes",
      ]);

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

      if (SEND_EMAIL_VIA_APPS_SCRIPT) {
        if (!data.officeEmailSent) {
          MailApp.sendEmail({
            to: targetOfficeEmail,
            replyTo: data.email || targetOfficeEmail,
            subject: `[${data.referenceId}] ${data.enquiryType} — ${data.studentName} (${data.grade})`,
            body:
              `New ${data.enquiryType}\n\n` +
              `Reference ID: ${data.referenceId}\n` +
              `Academic Year: ${data.academicYear}\n` +
              `Grade: ${data.grade}\n` +
              `Student Name: ${data.studentName}\n` +
              `DOB: ${data.dob}\n` +
              `Parent / Guardian: ${data.parentName}\n` +
              `Phone: ${data.phone}\n` +
              `Email: ${data.email || "Not provided"}\n` +
              `Address: ${data.city}\n` +
              `Notes: ${data.message || "-"}\n`,
          });
        }

        if (data.email && data.sendApplicantConfirmation && !data.applicantEmailSent) {
          MailApp.sendEmail({
            to: data.email,
            replyTo: targetOfficeEmail,
            subject: `Application Received — Hira Public School (${data.referenceId})`,
            body:
              `Dear ${data.parentName},\n\n` +
              `Thank you for submitting an ${data.enquiryType} for ${data.studentName} ` +
              `(${data.grade}, Academic Year ${data.academicYear}) at Hira Public School, Dhantola, Islampur.\n\n` +
              `Application Reference ID: ${data.referenceId}\n\n` +
              `Our admission office will reach out to you shortly on ${data.phone} to schedule your campus visit and interaction.\n\n` +
              `Admission Helplines: +91 73563 54353 / +91 99475 65954\n` +
              `Email: ${targetOfficeEmail}\n` +
              `Address: Haji Nagar, Mir Basti, Dhantola, Islampur, Uttar Dinajpur, West Bengal`,
          });
        }
      }
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
