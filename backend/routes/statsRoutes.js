import express from "express";
import Woman from "../models/Woman.js";
import Child from "../models/Child.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const totalWomen = await Woman.countDocuments();
    const totalChildren = await Child.countDocuments();
    // Example: reminders count (if collection exists)
    const totalReminders = 42; // Replace with actual count if you save reminders

    res.json({
      women: totalWomen,
      children: totalChildren,
      reminders: totalReminders,
    });
  } catch (err) {
    console.error("Stats Fetch Error:", err);
    res.status(500).json({ message: "Error fetching stats" });
  }
});

export default router;
