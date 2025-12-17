import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Email to admin
    const adminMailOptions = {
      from: process.env.SMTP_FROM,
      to: process.env.SMTP_TO,
      subject: `New Contact Form Submission: ${subject || 'No Subject'}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #c8102e 0%, #a00d26 100%); padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">New Contact Form Submission</h1>
          </div>
          <div style="padding: 20px; background: #f5f5f5;">
            <div style="background: white; padding: 20px; border-radius: 10px;">
              <h2 style="color: #c8102e; border-bottom: 2px solid #c8102e; padding-bottom: 10px;">Contact Details</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
              <p><strong>Subject:</strong> ${subject || 'No subject'}</p>
              <h3 style="color: #c8102e; margin-top: 20px;">Message:</h3>
              <p style="background: #f9f9f9; padding: 15px; border-left: 4px solid #c8102e; border-radius: 5px;">
                ${message}
              </p>
            </div>
          </div>
          <div style="background: #1a1a1a; color: white; padding: 15px; text-align: center;">
            <p style="margin: 0;">PaverBlock Solutions - Contact Form Notification</p>
          </div>
        </div>
      `,
    };

    // Email to customer
    const customerMailOptions = {
      from: process.env.SMTP_FROM,
      to: email,
      subject: 'Thank you for contacting PaverBlock Solutions',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #c8102e 0%, #a00d26 100%); padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">Thank You for Contacting Us!</h1>
          </div>
          <div style="padding: 20px; background: #f5f5f5;">
            <div style="background: white; padding: 20px; border-radius: 10px;">
              <h2 style="color: #c8102e;">Dear ${name},</h2>
              <p>Thank you for reaching out to PaverBlock Solutions. We have received your message and will get back to you as soon as possible.</p>
              <p>Our typical response time is within 24 hours during business days.</p>
              <h3 style="color: #c8102e; margin-top: 20px;">Your Message:</h3>
              <p style="background: #f9f9f9; padding: 15px; border-left: 4px solid #c8102e; border-radius: 5px;">
                ${message}
              </p>
              <p style="margin-top: 20px;">In the meantime, feel free to:</p>
              <ul>
                <li>Explore our products at <a href="${process.env.NEXT_PUBLIC_SITE_URL}/products" style="color: #c8102e;">Products Page</a></li>
                <li>Customize your own design at <a href="${process.env.NEXT_PUBLIC_SITE_URL}/customize" style="color: #c8102e;">Customization Tool</a></li>
                <li>Chat with us on <a href="https://wa.me/9667736777" style="color: #25D366;">WhatsApp</a></li>
              </ul>
            </div>
          </div>
          <div style="background: #1a1a1a; color: white; padding: 15px; text-align: center;">
            <p style="margin: 0;"><strong>PaverBlock Solutions</strong></p>
            <p style="margin: 5px 0;">Phone: 96677 36777 | Email: info@paverblock.com</p>
          </div>
        </div>
      `,
    };

    // Send emails
    await transporter.sendMail(adminMailOptions);
    await transporter.sendMail(customerMailOptions);

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
