import mongoose from "mongoose";

const checklistSchema = new mongoose.Schema(
  {
    memberType: { type: String, enum: ["child", "woman"], required: false },
    memberId: { type: mongoose.Schema.Types.ObjectId, refPath: "memberType" },
    vaccinationName: { type: String, required: true },
    status: { type: String, enum: ["pending", "completed"], default: "pending" },
  },
  { timestamps: true }
);

export default mongoose.model("Checklist", checklistSchema);
