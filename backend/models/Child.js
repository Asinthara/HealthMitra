import mongoose from "mongoose";

const childSchema = new mongoose.Schema({
  name: { type: String, required: true },
  guardianName: { type: String, required: true },
  age: { type: Number, required: true },
  dob: { type: String }, // ✅ Must match "dob"
  phone: { type: String }, // ✅ Must match "phone"
});

export default mongoose.model("Child", childSchema);
