import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// translate text using OpenAI
router.post("/", async (req, res) => {
  const { text, targetLang } = req.body;
  try {
    const prompt = `Translate the following text into ${targetLang} language:\n\n${text}`;
    const result = await client.responses.create({
      model: "gpt-4.1-mini",
      input: prompt,
    });
    res.json({ translatedText: result.output[0].content[0].text });
  } catch (err) {
    console.error("Translate Error:", err);
    res.status(500).json({ message: "Translation failed" });
  }
});

export default router;
