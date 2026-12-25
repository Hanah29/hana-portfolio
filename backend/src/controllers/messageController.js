import pool from "../config/db.js";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// Escape user input before placing it in HTML email.
const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });

export const createMessage = async (req, res) => {
  try {
    const { name, email, subject, message, website } = req.body;

    // Honeypot: bots may fill this hidden field.
    if (typeof website === "string" && website.trim() !== "") {
      return res.status(400).json({
        success: false,
        message: "Invalid submission.",
      });
    }

    // Check that all required fields are strings.
    if (
      ![name, email, subject, message].every(
        (value) => typeof value === "string"
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid form information.",
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    // Required fields.
    if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields.",
      });
    }

    // Length validation.
    if (
      cleanName.length > 150 ||
      cleanEmail.length > 255 ||
      cleanSubject.length > 255 ||
      cleanMessage.length > 5000
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more fields are too long.",
      });
    }

    // Basic email validation.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Save message in Neon.
    const result = await pool.query(
      `INSERT INTO messages (name, email, subject, message)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, subject, created_at`,
      [cleanName, cleanEmail, cleanSubject, cleanMessage]
    );

    // Send email notification.
    try {
      const emailResult = await resend.emails.send({
        from: "Portfolio <onboarding@resend.dev>",
        to: ["hanaam1629@gmail.com"],
        replyTo: cleanEmail,
        subject: `New Portfolio Message: ${cleanSubject}`,
        html: `
          <h2>New Portfolio Contact Message</h2>
          <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(cleanSubject)}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(cleanMessage).replace(/\n/g, "<br>")}</p>
        `,
      });

      if (emailResult.error) {
        console.error("Resend error:", emailResult.error);
      }
    } catch (emailError) {
      console.error("Email notification failed:", emailError.message);
    }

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