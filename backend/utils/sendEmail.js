const nodemailer = require("nodemailer");

const sendEmail = async (to, subject, text) => {
  const user = process.env.EMAIL_USER || process.env.Email_USER;
  const pass = process.env.EMAIL_PASS || process.env.Email_PASS;

  if (!user || !pass) {
    throw new Error("Email credentials are missing. Set EMAIL_USER and EMAIL_PASS in .env.");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  return transporter.sendMail({
    from: user,
    to,
    subject,
    text,
  });
};

module.exports = sendEmail;
