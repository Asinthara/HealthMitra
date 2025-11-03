import express from "express";
import OpenAI from "openai";

const router = express.Router();
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// POST /api/ai/healthtips
router.post("/healthtips", async (req, res) => {
  try {
    const { category } = req.body; // "child" or "woman"
    const prompt =
      category === "child"
        ? "Provide 3 short child health tips with diet and vaccination focus."
        : "Provide 3 short pregnancy health tips with diet and checkup focus.";

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const tips = completion.choices[0].message.content;
    res.json({ success: true, tips });
  } catch (error) {
    console.error("AI Tips Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
