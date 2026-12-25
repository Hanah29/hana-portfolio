
import express from "express";
import { createMessage } from "../controllers/messageController.js";
import messageLimiter from "../middleware/messageLimiter.js";

const router = express.Router();

router.post("/",messageLimiter, createMessage);

export default router;
