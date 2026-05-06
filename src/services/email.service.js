const sgMail = require('@sendgrid/mail');

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const sendLeadNotification = async (lead) => {
  const adminEmail = process.env.ADMIN_EMAIL || 'sdrsgoldfinance@gmail.com';
  console.log("📩 Sending email to:", adminEmail);
  
  let subject = "";
  let html = "";

  if (lead.source === "EXPRESS") {
    subject = "New Express Valuation Request";
    html = `
      <h2>Express Valuation Request</h2>
      <p><strong>Name:</strong> ${lead.name}</p>
      <p><strong>Phone:</strong> ${lead.phone}</p>
      <p><strong>Gold Weight:</strong> ${lead.goldWeight || 'N/A'} grams</p>
    `;
  }

  if (lead.source === "APPRAISAL") {
    subject = "New Appraisal Request";
    html = `
      <h2>Appraisal Request</h2>
      <p><strong>Name:</strong> ${lead.name}</p>
      <p><strong>Phone:</strong> ${lead.phone}</p>
      ${lead.email ? `<p><strong>Email:</strong> ${lead.email}</p>` : ''}
      ${lead.message ? `<p><strong>Message:</strong> ${lead.message}</p>` : ''}
    `;
  }

  html += `<p><em>Submitted at: ${new Date(lead.createdAt).toLocaleString()}</em></p>`;

  const msg = {
    to: adminEmail,
    from: process.env.SENDGRID_FROM_EMAIL,
    subject,
    html
  };

  try {
    await sgMail.send(msg);
    console.log("✅ Email sent successfully");
  } catch (error) {
    console.error("❌ SendGrid Error:", error.response?.body || error.message);
    throw error;
  }
};

module.exports = {
  sendLeadNotification,
};
