import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Simple email validation
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Create transporter with Gmail SMTP
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    tls: {
      rejectUnauthorized: false
    }
  });
};

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message, company, projectType, inquiryType } = await request.json();

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address' },
        { status: 400 }
      );
    }

    // Create transporter
    const transporter = createTransporter();

    // Verify connection
    try {
      await transporter.verify();
    } catch (error) {
      console.error('SMTP connection failed:', error);
      return NextResponse.json(
        { error: 'Email service temporarily unavailable' },
        { status: 500 }
      );
    }

    // Email options for admin notification
    const adminMailOptions = {
      from: `"${process.env.NEXT_PUBLIC_APP_NAME} Contact Form" <${process.env.SMTP_USER}>`,
      to: process.env.ORDER_NOTIFICATIONS_EMAIL,
      subject: `New Contact Form Message: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #2563eb;">New Contact Form Message</h2>
          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>From:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            ${company ? `<p><strong>Company:</strong> ${company}</p>` : ''}
            ${inquiryType ? `<p><strong>Inquiry Type:</strong> ${inquiryType}</p>` : ''}
            ${projectType ? `<p><strong>Project Type:</strong> ${projectType}</p>` : ''}
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong></p>
            <div style="background-color: white; padding: 15px; border-radius: 6px; border-left: 4px solid #2563eb; margin-top: 10px;">
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
          <p><strong>Received at:</strong> ${new Date().toLocaleString()}</p>
        </div>
      `,
      text: `
New Contact Form Message

From: ${name}
Email: ${email}
${company ? `Company: ${company}` : ''}
${inquiryType ? `Inquiry Type: ${inquiryType}` : ''}
${projectType ? `Project Type: ${projectType}` : ''}
Subject: ${subject}

Message:
${message}

Received at: ${new Date().toLocaleString()}
      `
    };

    // Auto-reply email to the sender
    const autoReplyMailOptions = {
      from: `"${process.env.NEXT_PUBLIC_APP_NAME}" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `Thank you for contacting ${process.env.NEXT_PUBLIC_APP_NAME}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #2563eb; text-align: center;">Thank You for Reaching Out!</h1>
          <p style="font-size: 16px; line-height: 1.6; color: #374151;">
            Dear ${name},
          </p>
          <p style="font-size: 16px; line-height: 1.6; color: #374151;">
            Thank you for contacting CEO Writes! We've received your message regarding "${subject}"${company ? ` from ${company}` : ''} and appreciate you taking the time to reach out.
          </p>
          <p style="font-size: 16px; line-height: 1.6; color: #374151;">
            Our team will review your message and get back to you within 24-48 hours. In the meantime, feel free to explore our latest articles and insights on business strategy, technology trends, and leadership.
          </p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/blog"
               style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">
              Read Our Latest Articles
            </a>
          </div>
          <p style="font-size: 16px; line-height: 1.6; color: #374151;">
            If you have any urgent matters, please don't hesitate to reach out to us directly at ${process.env.ORDER_NOTIFICATIONS_EMAIL}.
          </p>
          <p style="font-size: 16px; line-height: 1.6; color: #374151;">
            Best regards,<br>
            The CEO Writes Team
          </p>
        </div>
      `,
      text: `
Thank you for contacting CEO Writes!

Dear ${name},

Thank you for your message regarding "${subject}"${company ? ` from ${company}` : ''}. We've received it and appreciate you reaching out.

Our team will review your message and get back to you within 24-48 hours.

In the meantime, feel free to explore our latest articles: ${process.env.NEXT_PUBLIC_APP_URL}/blog

If you have any urgent matters, please contact us directly at ${process.env.ORDER_NOTIFICATIONS_EMAIL}.

Best regards,
The CEO Writes Team
      `
    };

    // Send both emails
    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(autoReplyMailOptions)
    ]);

    return NextResponse.json({
      message: 'Thank you for your message! We\'ll get back to you soon.',
      success: true
    });

  } catch (error) {
    console.error('Contact form API error:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}

export const dynamic = 'force-dynamic';
