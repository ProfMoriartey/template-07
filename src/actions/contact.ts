"use server";

import nodemailer from "nodemailer";

// Visitor input goes into an HTML email, so it is escaped first
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export interface ContactFormState {
  status: "idle" | "sent" | "error";
  message: string;
}

const field = (formData: FormData, name: string) => {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
};

export async function sendContactEmail(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Honeypot: people never see this field, bots tend to fill it. Pretend it worked.
  if (field(formData, "company_site")) {
    return { status: "sent", message: "Thanks, your message is on its way." };
  }

  const name = field(formData, "name").slice(0, 200);
  const email = field(formData, "email").slice(0, 200);
  const message = field(formData, "message").slice(0, 5000);

  if (!name || !email || !message) {
    return {
      status: "error",
      message: "Please fill in your name, email and message.",
    };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      status: "error",
      message: "That email address doesn't look right. Please check it.",
    };
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error("Contact form: EMAIL_USER and EMAIL_PASS are not set");
    return {
      status: "error",
      message:
        "The contact form isn't set up yet. Please email us directly instead.",
    };
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `New enquiry from ${name.replace(/[\r\n]/g, " ")}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <h3>New contact form enquiry</h3>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\r?\n/g, "<br>")}</p>
      `,
    });
    return {
      status: "sent",
      message: "Thanks, your message is on its way. We'll reply soon.",
    };
  } catch (error) {
    console.error("Contact form email failed:", error);
    return {
      status: "error",
      message:
        "Something went wrong sending your message. Please email us directly instead.",
    };
  }
}
