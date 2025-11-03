import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import childRoutes from "./routes/childRoutes.js";
import womanRoutes from "./routes/womanRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import reminderRoutes from "./routes/reminderRoutes.js";
import translateRoutes from "./routes/translateRoutes.js";
import aiTipsRoutes from "./routes/aiTipsRoutes.js";
import statsRoutes from "./routes/statsRoutes.js";
dotenv.config();
const app = express();

app.use(cors());
app.use(express.json({
  origin: "http://localhost:3000", // React app origin
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
app.use("/uploads", express.static("uploads"));

// connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("MongoDB Error:", err));

// routes
app.use("/api/auth", authRoutes);
app.use("/api/children", childRoutes);
app.use("/api/women", womanRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/reminders", reminderRoutes);
app.use("/api/translate", translateRoutes);
app.use("/api/ai-tips", aiTipsRoutes);
app.use("/api/stats", statsRoutes);

// test route
app.get("/", (req, res) => res.send("HealthMitra Backend is Running 🚀"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
