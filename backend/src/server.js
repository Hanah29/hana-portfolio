
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import messageRoutes from "./routes/messageRoutes.js";

dotenv.config();

const app = express();

app.set("trust proxy", 1);

// 1. Middleware MUST come before routes
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://hana-portfolio-virid.vercel.app",
  ],
}));

app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

// 2. Test backend
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Hana Portfolio Backend API is running!",
  });
});

// 3. Test Neon database
app.get("/api/health/db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      success: true,
      message: "Neon database connected successfully!",
      time: result.rows[0].now,
    });
  } catch (error) {
    console.error("Database connection error:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed.",
    });
  }
});

// 4. Message routes AFTER middleware
app.use("/api/messages", messageRoutes);

// 5. Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
