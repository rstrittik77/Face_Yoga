import nodemailer from "nodemailer";
import type { Program } from "@/lib/products";

const FALLBACK_BUSINESS_EMAIL = "rstrittik93@gmail.com";

export type ContactSubmission = {
  name: string;
  email: string;
  category: "Query" | "Feedback" | "Complaint";
  message: string;
};

export type PurchaseEmailPayload = {
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  program: Program;
  paymentId: string;
  orderId: string;
};

function getBusinessEmail() {
  return process.env.BUSINESS_EMAIL?.trim() || FALLBACK_BUSINESS_EMAIL;
}

function createTransporter() {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpUser || !smtpPass) {
    throw new Error(
      "SMTP credentials are missing. Set SMTP_USER and SMTP_PASS to enable email delivery."
    );
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || "465"),
    secure: (process.env.SMTP_SECURE || "true").toLowerCase() === "true",
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const fromAddress = process.env.EMAIL_FROM?.trim() || smtpUser;

  return { transporter, fromAddress };
}

export async function sendContactSubmissionEmail(payload: ContactSubmission) {
  const { transporter, fromAddress } = createTransporter();
  const businessEmail = getBusinessEmail();

  await transporter.sendMail({
    from: `Ankita Tyagi Face Yoga <${fromAddress}>`,
    to: businessEmail,
    replyTo: payload.email,
    subject: `[Website ${payload.category}] ${payload.name}`,
    text: [
      `Category: ${payload.category}`,
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      "",
      "Message:",
      payload.message,
    ].join("\n"),
  });

  await transporter.sendMail({
    from: `Ankita Tyagi Face Yoga <${fromAddress}>`,
    to: payload.email,
    subject: "We received your message",
    text: `Hi ${payload.name},

Thank you for reaching out to Ankita Tyagi Face Yoga. We have received your ${payload.category.toLowerCase()} and will get back to you soon.

Your message:
${payload.message}

Warm regards,
Team Ankita Tyagi Face Yoga`,
  });
}

export async function sendPurchaseConfirmationEmails(
  payload: PurchaseEmailPayload
) {
  const { transporter, fromAddress } = createTransporter();
  const businessEmail = getBusinessEmail();

  await transporter.sendMail({
    from: `Ankita Tyagi Face Yoga <${fromAddress}>`,
    to: payload.customerEmail,
    subject: "Payment confirmation - Ankita Tyagi Face Yoga",
    text: `Hi ${payload.customerName},

Thank you for your purchase.

Program: ${payload.program.name}
Amount: ${payload.program.priceDisplay}
Order ID: ${payload.orderId}
Payment ID: ${payload.paymentId}

Your access and further guidance will be shared shortly.

Warm regards,
Team Ankita Tyagi Face Yoga`,
  });

  await transporter.sendMail({
    from: `Ankita Tyagi Face Yoga <${fromAddress}>`,
    to: businessEmail,
    subject: `New purchase confirmed: ${payload.program.name}`,
    text: [
      "A purchase has been confirmed on the website.",
      "",
      `Customer: ${payload.customerName}`,
      `Customer Email: ${payload.customerEmail}`,
      `Customer Phone: ${payload.customerPhone || "Not provided"}`,
      `Program: ${payload.program.name}`,
      `Amount: ${payload.program.priceDisplay}`,
      `Order ID: ${payload.orderId}`,
      `Payment ID: ${payload.paymentId}`,
    ].join("\n"),
  });
}
