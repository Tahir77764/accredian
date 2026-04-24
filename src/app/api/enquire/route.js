import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const data = await request.json();
    const { name, email, phone, company, domain, candidates, mode, location } = data;

    // Create a transporter using Gmail
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email content for the Admin
    const adminMailOptions = {
      from: `"Accredian Enquiry" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVER_EMAIL,
      subject: `New Enterprise Enquiry from ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #1A73E8; border-bottom: 2px solid #1A73E8; padding-bottom: 10px;">New Partnership Enquiry</h2>
          <p><strong>Candidate Name:</strong> ${name}</p>
          <p><strong>Email Address:</strong> ${email}</p>
          <p><strong>Phone Number:</strong> ${phone}</p>
          <p><strong>Company Name:</strong> ${company}</p>
          <p><strong>Selected Domain:</strong> ${domain}</p>
          <p><strong>Number of Candidates:</strong> ${candidates}</p>
          <p><strong>Mode of Delivery:</strong> ${mode}</p>
          <p><strong>Location:</strong> ${location}</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
          <p style="font-size: 12px; color: #666;">This enquiry was submitted via the Accredian Landing Page.</p>
        </div>
      `,
    };

    // Send the email
    await transporter.sendMail(adminMailOptions);

    return NextResponse.json({ success: true, message: "Enquiry sent successfully!" }, { status: 200 });
  } catch (error) {
    console.error("Nodemailer Error:", error);
    return NextResponse.json({ success: false, message: "Failed to send enquiry." }, { status: 500 });
  }
}
