import { NextRequest, NextResponse } from 'next/server';

// Simple email validation
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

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

    // In a real application, you would:
    // 1. Store the email in a database
    // 2. Send a confirmation email
    // 3. Add to your email service provider (Mailchimp, ConvertKit, etc.)

    // For now, we'll just log it and return success
    console.log('Newsletter subscription:', { email, timestamp: new Date().toISOString() });

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return NextResponse.json({
      message: 'Thank you for subscribing! Please check your email for a confirmation link.',
      success: true
    });

  } catch (error) {
    console.error('Newsletter API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
