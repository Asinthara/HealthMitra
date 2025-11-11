import mongoose from "mongoose";

const womanSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    husbandName: { type: String, required: true },
    age: { type: Number, required: true },
    phone: { type: String, required: true },
    address: { type: String },
    month: { type: Number },
    checklist: [
      {
        checkup: { type: String },
        completed: { type: Boolean, default: false },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Woman", womanSchema);
