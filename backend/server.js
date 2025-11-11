import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import checklistRoutes from "./routes/checklistRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import childRoutes from "./routes/childRoutes.js";
import womanRoutes from "./routes/womanRoutes.js";
import reminderRoutes from "./routes/reminderRoutes.js";
import mongoose from "mongoose";
import aiRoutes from "./routes/aiRoutes.js";
dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// ROUTES
app.use("/api/users", userRoutes);
app.use("/api/children", childRoutes);
app.use("/api/women", womanRoutes);
app.use("/api/reminders", reminderRoutes);
app.use("/api/checklists", checklistRoutes);
app.use("/api/ai", aiRoutes);
// BASE ROUTE
app.get("/", (req, res) => {
  res.send("✅ HealthMitra Backend is Running...");
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => console.log("❌ Error connecting to MongoDB:", err));