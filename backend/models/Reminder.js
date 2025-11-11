import mongoose from "mongoose";

const reminderSchema = new mongoose.Schema(
  {
    recipientType: { type: String, enum: ["children", "women"], required: true },
    recipientId: { type: mongoose.Schema.Types.ObjectId, refPath: "recipientType" },
    message: { type: String, required: true },
    type: { type: String, enum: ["Text", "Voice"], default: "Text" },
    language: { type: String, default: "English" },
  },
  { timestamps: true }
);

export default mongoose.model("Reminder", reminderSchema);
