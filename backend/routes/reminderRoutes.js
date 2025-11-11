import express from "express";
import { sendReminder } from "../controllers/reminderController.js";

const router = express.Router();

// ✅ Route to send SMS reminder
router.post("/send", sendReminder);

export default router;
