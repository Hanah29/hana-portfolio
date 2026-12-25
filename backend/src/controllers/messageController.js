import pool from "../config/db.js";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const createMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields.",
      });
    }

    // 1. Save message in Neon
    const result = await pool.query(
      `INSERT INTO messages (name, email, subject, message)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, subject, created_at`,
      [name.trim(), email.trim(), subject.trim(), message.trim()]
    );

    // 2. Send email notification
    try {
      const emailResult = await resend.emails.send({
        from: "Portfolio <onboarding@resend.dev>",
        to: ["hanaam1629@gmail.com"],
        replyTo: email.trim(),
        subject: `New Portfolio Message: ${subject}`,
        html: `
          <h2>New Portfolio Contact Message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `,
      });

      if (emailResult.error) {
        console.error("Resend error:", emailResult.error);
      }
    } catch (emailError) {
      console.error("Email notification failed:", emailError.message);
    }

    // 3. Return success
    return res.status(201).json({
      success: true,
      message: "Your message was sent successfully!",
      data: result.rows[0],
    });

  } catch (error) {
    console.error("Contact message error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
};