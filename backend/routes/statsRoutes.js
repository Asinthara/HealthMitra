import express from "express";
import Stats from "../models/Stats.js";

const router = express.Router();

// 📊 Get stats (women, children, reminders)
router.get("/", async (req, res) => {
  try {
    const stats = await Stats.findOne();
    if (!stats) {
      const newStats = new Stats({ women: 0, children: 0, reminders: 0 });
      await newStats.save();
      return res.json(newStats);
    }
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ➕ Increment reminders count
router.post("/increment", async (req, res) => {
  try {
    let stats = await Stats.findOne();
    if (!stats) {
      stats = new Stats({ women: 0, children: 0, reminders: 0 });
    }
    stats.reminders += 1;
    await stats.save();
    res.json({ success: true, message: "Reminder count updated" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
