const nodemailer = require("nodemailer");
const env = require("../config/env");

function createTransport() {
  if (!env.email.host) {
    return null;
  }

  return nodemailer.createTransport({
    host: env.email.host,
    port: env.email.port,
    secure: env.email.secure,
    auth:
      env.email.user && env.email.password
        ? {
            user: env.email.user,
            pass: env.email.password,
          }
        : undefined,
  });
}

async function sendEmail({ to, subject, text, html }) {
  const transport = createTransport();

  if (!transport) {
    console.info("[OrganConnect email preview]", {
      to,
      subject,
      text,
    });
    return;
  }

  await transport.sendMail({
    from: env.email.from,
    to,
    subject,
    text,
    html,
  });
}

async function sendVerificationEmail({ to, token }) {
  const link = `${env.appUrl}/verify-email?token=${encodeURIComponent(token)}`;

  await sendEmail({
    to,
    subject: "Verify your OrganConnect account",
    text: `Verify your OrganConnect account: ${link}`,
    html: `<p>Verify your OrganConnect account:</p><p><a href="${link}">${link}</a></p>`,
  });
}

async function sendPasswordResetEmail({ to, token }) {
  const link = `${env.appUrl}/reset-password?token=${encodeURIComponent(token)}`;

  await sendEmail({
    to,
    subject: "Reset your OrganConnect password",
    text: `Reset your OrganConnect password: ${link}`,
    html: `<p>Reset your OrganConnect password:</p><p><a href="${link}">${link}</a></p>`,
  });
}

async function sendVolunteerStatusEmail({ to, status }) {
  await sendEmail({
    to,
    subject: "Your OrganConnect volunteer application status",
    text: `Your volunteer application status is now: ${status}.`,
    html: `<p>Your OrganConnect volunteer application status is now: <strong>${status}</strong>.</p>`,
  });
}

module.exports = {
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendVolunteerStatusEmail,
};
