import express from "express";
import mongoose from "mongoose";
import twilio from "twilio";
import translate from "@iamtraction/google-translate";

const router = express.Router();

// Twilio client setup
const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// 🧩 Define Child Schema (if not already in models)
const childSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    guardianName: { type: String, required: true },
    age: { type: Number, required: true },
    dob: { type: Date, required: true },
    phone: { type: String, required: true },
  },
  { timestamps: true }
);

const Child = mongoose.model("Child", childSchema);

// ➕ Add a new child
router.post("/add", async (req, res) => {
  try {
    console.log("📥 Received child data:", req.body);
    const child = new Child(req.body);
    await child.save();
    res.json(child);
  } catch (err) {
    console.error("❌ Error adding child:", err);
    res.status(500).json({ message: "Error adding child", error: err.message });
  }
});

// 📋 Get all children
router.get("/", async (req, res) => {
  try {
    const children = await Child.find().sort({ createdAt: -1 });
    res.json(children);
  } catch (err) {
    console.error("❌ Error fetching children:", err);
    res.status(500).json({ message: err.message });
  }
});

// 🔤 Basic list (for dropdowns)
router.get("/list/basic", async (req, res) => {
  try {
    const list = await Child.find({}, { name: 1, phone: 1 });
    res.json(list);
  } catch (err) {
    console.error("❌ Error fetching list:", err);
    res.status(500).json({ message: err.message });
  }
});

// ❌ Delete a child
router.delete("/:id", async (req, res) => {
  try {
    await Child.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Child deleted successfully" });
  } catch (err) {
    console.error("❌ Delete Error:", err);
    res.status(500).json({ message: err.message });
  }
});

// 📩 Send SMS or Voice Message for Children
router.post("/message/:id", async (req, res) => {
  try {
    console.log("📩 Incoming CHILD message request:");
    console.log("ID:", req.params.id);
    console.log("Body:", req.body);

    const { message, type, language } = req.body;
    const child = await Child.findById(req.params.id);

    if (!child) {
      return res.status(404).json({ message: "Child not found" });
    }

    let finalMessage = message;

    // 🌍 Translate if needed
    if (language && language !== "en") {
      try {
        const translated = await translate(message, { to: language });
        finalMessage = translated.text;
        console.log("🌍 Translated message:", finalMessage);
      } catch (err) {
        console.error("❌ Translation failed:", err.message);
        finalMessage = message;
      }
    }

    // ✅ Send SMS or Voice
    if (type === "text") {
      await client.messages.create({
        body: finalMessage,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: child.phone,
      });
      console.log("✅ Child SMS sent successfully");
    } else if (type === "voice") {
      await client.calls.create({
        twiml: `<Response><Say language="${language}">${finalMessage}</Say></Response>`,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: child.phone,
      });
      console.log("✅ Voice call sent successfully");
    }

    res.json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("❌ Child Message Error:", error);
    res.status(500).json({ message: "Error sending message", error: error.message });
  }
});

export default router;
