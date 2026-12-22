import { site } from "./site";

type Enquiry = {
  name: string;
  company: string;
  email: string;
  phone: string;
  productFamily: string;
  message: string;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]!);
}

export function renderEnquiryEmail(enquiry: Enquiry) {
  const details = [
    ["Product family", enquiry.productFamily || "To be discussed"],
    ["Name", enquiry.name],
    ["Company", enquiry.company],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone || "Not provided"],
  ];

  const text = [
    `${site.name} | Website contact form`,
    "New website enquiry",
    "",
    ...details.map(([label, value]) => `${label}: ${value}`),
    "",
    "Enquiry message:",
    enquiry.message,
    "",
    "Reply to this email to contact the sender.",
  ].join("\n");

  const detailRows = details.map(([label, value]) => `
    <tr>
      <th scope="row" width="33%" align="left" valign="top" style="padding:10px 12px 10px 0;border-bottom:1px solid #e2e7ef;color:#49546a;font-size:13px;line-height:19px;">${label}</th>
      <td valign="top" style="padding:10px 0;border-bottom:1px solid #e2e7ef;color:#17212d;font-size:15px;line-height:21px;overflow-wrap:anywhere;word-wrap:break-word;">${escapeHtml(value)}</td>
    </tr>`).join("");
  const message = escapeHtml(enquiry.message).replace(/\r\n|\r|\n/g, "<br>");

  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>New website enquiry | ${site.name}</title></head>
<body style="margin:0;padding:0;background:#f2f5fa;font-family:Arial,Helvetica,sans-serif;color:#17212d;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#f2f5fa" style="background:#f2f5fa;">
    <tr>
      <td align="center" bgcolor="#1c4486" style="background:#1c4486;padding:25px 16px 22px;color:#ffffff;font-size:21px;line-height:28px;font-weight:bold;">${site.name}</td>
    </tr>
    <tr>
      <td align="center" bgcolor="#1c4486" style="background:#1c4486;padding:0 12px;">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;">
          <tr><td bgcolor="#ffffff" style="background:#ffffff;border-top:4px solid #ecd391;border-radius:10px 10px 0 0;padding:24px 24px 14px;text-align:left;">
            <p style="margin:0 0 8px;color:#1c4486;font-size:12px;line-height:18px;font-weight:bold;letter-spacing:1.4px;text-transform:uppercase;">Website contact form</p>
            <h1 style="margin:0;color:#17212d;font-size:29px;line-height:35px;">New website enquiry</h1>
          </td></tr>
        </table>
      </td>
    </tr>
    <tr>
      <td align="center" style="padding:0 12px 24px;">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;">
          <tr><td bgcolor="#ffffff" style="background:#ffffff;border-radius:0 0 10px 10px;padding:0 24px 26px;text-align:left;">
            <table aria-label="Enquiry details" width="100%" cellspacing="0" cellpadding="0" border="0" style="table-layout:fixed;">${detailRows}</table>
            <h2 style="margin:23px 0 10px;font-size:17px;line-height:24px;">Enquiry message</h2>
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="table-layout:fixed;">
              <tr><td bgcolor="#f2f5fa" style="background:#f2f5fa;border-left:3px solid #1c4486;padding:14px 16px;font-size:15px;line-height:23px;overflow-wrap:anywhere;word-wrap:break-word;">${message}</td></tr>
            </table>
            <p style="margin:19px 0 0;color:#49546a;font-size:13px;line-height:20px;">Reply to this email to contact the sender.</p>
          </td></tr>
          <tr><td align="center" style="padding:17px 0 0;font-size:13px;line-height:20px;"><a href="${site.website}" style="color:#1c4486;text-decoration:underline;">Metal Crowns Limited website</a></td></tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { text, html };
}
