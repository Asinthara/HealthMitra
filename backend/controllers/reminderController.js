import twilio from "twilio";
import dotenv from "dotenv";
dotenv.config();

// Load translation library safely
let translate;
try {
  const gTranslate = await import("@vitalets/google-translate-api");
  // Support both default & named exports
  translate = gTranslate?.default || gTranslate;
  if (typeof translate !== "function") {
    // Handle case where the function is nested
    translate = gTranslate?.translate || translate;
  }
  if (typeof translate === "function") {
    console.log("🌐 Translation library loaded successfully.");
  } else {
    throw new Error("Translate function not found.");
  }
} catch (err) {
  console.warn("⚠️ Translation library not installed or invalid — using original text.");
  // fallback function
  translate = async (text, { to }) => ({ text });
}

// Initialize Twilio client
let client;
try {
  client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
  console.log("✅ Twilio client initialized.");
} catch (err) {
  console.error("❌ Twilio initialization failed:", err.message);
}

// Send Reminder Controller
export const sendReminder = async (req, res) => {
  try {
    const { phone, message, language, mode } = req.body;

    if (!phone || !message) {
      return res.status(400).json({ message: "Phone and message are required." });
    }

    // Translate message safely
    let translatedText = message;
    try {
      const result = await translate(message, { to: language || "en" });
      translatedText = result?.text || message;
      console.log(`🌍 Translated message (${language || "en"}):`, translatedText);
    } catch (err) {
      console.warn("⚠️ Translation failed, using original text:", err.message);
    }

    // Send SMS via Twilio
    if (mode === "text") {
      const msg = await client.messages.create({
        body: translatedText,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: phone,
      });
      console.log(`📱 SMS sent to ${phone}`);
      return res.json({ success: true, message: "SMS sent successfully.", sid: msg.sid });
    }

    // Send Voice Call via Twilio
    if (mode === "voice") {
      const call = await client.calls.create({
        twiml: `<Response><Say>${translatedText}</Say></Response>`,
        to: phone,
        from: process.env.TWILIO_PHONE_NUMBER,
      });
      console.log(`📞 Voice call placed to ${phone}`);
      return res.json({ success: true, message: "Voice call placed successfully.", sid: call.sid });
    }

    return res.status(400).json({ message: "Invalid reminder mode." });
  } catch (error) {
    console.error("❌ Error sending reminder:", error);
    res.status(500).json({ message: "Failed to send reminder.", error: error.message });
  }
};
