import { NextResponse } from "next/server";
import { Resend } from "resend";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const POST = async (req) => {
  try {
    const body = await req.json();
    const userName = body?.userName?.trim();
    const email = body?.email?.trim();
    const message = body?.message?.trim();

    if (!userName || !email || !message) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide your name, email, and message to continue.",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a valid email address.",
        },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY || !process.env.MY_EMAIL) {
      return NextResponse.json(
        {
          success: false,
          message: "Contact service is not configured right now.",
        },
        { status: 500 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const safeName = escapeHtml(userName);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

    const { data, error } = await resend.emails.send({
      from: "Portfolio contact <onboarding@resend.dev>",
      to: process.env.MY_EMAIL,
      replyTo: email,
      subject: `Portfolio contact from ${userName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #007BFF;">New Contact Form Submission 📬</h2>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 10px; margin: 20px 0;">
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Message:</strong></p>
            <div style="background-color: white; padding: 15px; border-radius: 5px; margin-top: 10px;">
              ${safeMessage}
            </div>
          </div>
          <p style="color: #6A7280; font-size: 12px;">
            This message was sent from your portfolio contact form.
          </p>
        </div>`,
    });

    if (error) {
      return NextResponse.json(
        {
          success: false,
          message: "Failed to send the email. Please try again later.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Thanks for reaching out! I’ve received your message and will get back to you very soon.",
        data,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to send the email. Please try again later.",
      },
      { status: 500 }
    );
  }
};