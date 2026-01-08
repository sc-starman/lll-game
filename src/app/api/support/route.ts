import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Define the request body type
interface SupportRequest {
  subject: string;
  message: string;
}

export async function POST(request: Request) {
  try {
    // Parse the request body
    const body: SupportRequest = await request.json();
    const { subject, message } = body;

    // Validate the request
    if (!subject || !message) {
      return NextResponse.json(
        { error: 'Subject and message are required' },
        { status: 400 }
      );
    }

    // Create a transporter with SMTP configuration
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    // Set up email data
    const mailOptions = {
      from: process.env.SMTP_FROM || 'noreply@lucky10.io',
      to: process.env.SUPPORT_EMAIL || 'hello@lucky10.io',
      subject: `Support Request: ${subject}`,
      text: message,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">New Support Request</h2>
          <div style="padding: 20px; border: 1px solid #eee; border-radius: 5px;">
            <h3 style="margin-top: 0;">Subject: ${subject}</h3>
            <div style="white-space: pre-wrap;">${message.replace(/\n/g, '<br>')}</div>
          </div>
          <p style="color: #777; font-size: 12px; margin-top: 20px;">
            This message was sent from the Lucky10 support form.
          </p>
        </div>
      `,
    };

    // Send the email
    await transporter.sendMail(mailOptions);

    // Return success response
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error sending support email:', error);
    return NextResponse.json(
      { error: 'Failed to send support email' },
      { status: 500 }
    );
  }
}
