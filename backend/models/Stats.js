import mongoose from "mongoose";

const statsSchema = new mongoose.Schema({
  women: { type: Number, default: 0 },
  children: { type: Number, default: 0 },
  reminders: { type: Number, default: 0 },
});

export default mongoose.model("Stats", statsSchema);
