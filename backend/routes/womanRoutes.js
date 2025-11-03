import express from "express";
import Woman from "../models/Woman.js";
import twilio from "twilio";
import translate from "@iamtraction/google-translate";

const router = express.Router();
const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// 🟢 Add new woman
router.post("/add", async (req, res) => {
  try {
    console.log("📥 Received woman data:", req.body); // ✅ Log what frontend sends
    const woman = new Woman(req.body);
    await woman.save();
    res.json(woman);
  } catch (error) {
    console.error("❌ Add Woman Error:", error);
    res.status(500).json({ message: error.message });
  }
});

// 🟢 Get all women
router.get("/", async (req, res) => {
  try {
    const women = await Woman.find().sort({ createdAt: -1 });
    res.json(women);
  } catch (err) {
    console.error("❌ Fetch Women Error:", err);
    res.status(500).json({ message: err.message });
  }
});

// 🟢 Get basic list (id, name, phone)
router.get("/list/basic", async (req, res) => {
  try {
    const list = await Woman.find({}, { name: 1, phone: 1 });
    res.json(list);
  } catch (err) {
    console.error("❌ List Fetch Error:", err);
    res.status(500).json({ message: err.message });
  }
});

// 🟢 Delete woman
router.delete("/:id", async (req, res) => {
  try {
    await Woman.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Woman deleted successfully!" });
  } catch (err) {
    console.error("❌ Delete Woman Error:", err);
    res.status(500).json({ message: err.message });
  }
});

// 🟢 Send SMS or Voice Message
router.post("/message/:id", async (req, res) => {
  try {
    console.log("📩 Incoming message request:");
    console.log("ID:", req.params.id);
    console.log("Body:", req.body);

    const { message, type, language } = req.body;
    const woman = await Woman.findById(req.params.id);

    if (!woman) {
      return res.status(404).json({ message: "Woman not found" });
    }

    let finalMessage = message;

    // 🌍 Translate message if language is not English
    if (language && language !== "en") {
      try {
        const translated = await translate(message, { to: language });
        finalMessage = translated.text;
        console.log("🌍 Translated message:", finalMessage);
      } catch (translateErr) {
        console.error("❌ Translation failed:", translateErr.message);
      }
    }

    // 💬 Send SMS
    if (type === "text") {
      await client.messages.create({
        body: finalMessage,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: woman.phone,
      });
      console.log("✅ SMS sent successfully");
    }

    // 📞 Send Voice Call
    else if (type === "voice") {
      await client.calls.create({
        twiml: `<Response><Say language="${language}">${finalMessage}</Say></Response>`,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: woman.phone,
      });
      console.log("✅ Voice call made successfully");
    }

    res.json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("❌ Message Error:", error);
    res
      .status(500)
      .json({ message: "Error sending message", error: error.message });
  }
});

export default router;
