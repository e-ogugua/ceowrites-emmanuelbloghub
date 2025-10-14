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
    const { email } = await request.json();

    // Validate email
    if (!email || typeof email !== 'string') {
      return NextResponse.json(
        { error: 'Email is required' },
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

    // Email options for subscriber
    const subscriberMailOptions = {
      from: `"${process.env.NEXT_PUBLIC_APP_NAME}" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `Welcome to ${process.env.NEXT_PUBLIC_APP_NAME} Newsletter!`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #2563eb; text-align: center;">Welcome to CEO Writes!</h1>
          <p style="font-size: 16px; line-height: 1.6; color: #374151;">
            Thank you for subscribing to the CEO Writes newsletter! You're now part of a community of entrepreneurs, leaders, and innovators who receive weekly insights on:
          </p>
          <ul style="color: #374151; padding-left: 20px;">
            <li>Business strategy and growth</li>
            <li>Technology trends and innovations</li>
            <li>Leadership insights and personal development</li>
            <li>African tech ecosystem updates</li>
          </ul>
          <p style="font-size: 16px; line-height: 1.6; color: #374151;">
            Look forward to receiving valuable content that will help you navigate your entrepreneurial journey and stay ahead in the rapidly evolving world of technology and business.
          </p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/blog"
               style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">
              Explore Our Latest Articles
            </a>
          </div>
          <p style="font-size: 14px; color: #6b7280; text-align: center;">
            You can unsubscribe at any time by clicking the unsubscribe link in any newsletter email.
          </p>
        </div>
      `,
      text: `
Welcome to CEO Writes Newsletter!

Thank you for subscribing! You're now part of our community of entrepreneurs and leaders.

You'll receive weekly insights on:
- Business strategy and growth
- Technology trends and innovations
- Leadership insights and personal development
- African tech ecosystem updates

Visit our blog: ${process.env.NEXT_PUBLIC_APP_URL}/blog

You can unsubscribe at any time.
      `
    };

    // Email options for admin notification
    const adminMailOptions = {
      from: `"${process.env.NEXT_PUBLIC_APP_NAME}" <${process.env.SMTP_USER}>`,
      to: process.env.ORDER_NOTIFICATIONS_EMAIL,
      subject: `New Newsletter Subscription: ${email}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #2563eb;">New Newsletter Subscription</h2>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subscribed at:</strong> ${new Date().toLocaleString()}</p>
          <p><strong>Total Subscribers:</strong> Growing daily!</p>
        </div>
      `,
      text: `
New Newsletter Subscription

Email: ${email}
Subscribed at: ${new Date().toLocaleString()}
Total Subscribers: Growing daily!
      `
    };

    // Send both emails
    await Promise.all([
      transporter.sendMail(subscriberMailOptions),
      transporter.sendMail(adminMailOptions)
    ]);

    return NextResponse.json({
      message: 'Thank you for subscribing! Please check your email for a confirmation message.',
      success: true
    });

  } catch (error) {
    console.error('Newsletter API error:', error);
    return NextResponse.json(
      { error: 'Failed to process subscription. Please try again later.' },
      { status: 500 }
    );
  }
}
