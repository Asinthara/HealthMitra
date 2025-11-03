import mongoose from "mongoose";

const childSchema = new mongoose.Schema({
  name: { type: String, required: true },
  guardianName: { type: String, required: true },
  age: { type: Number, required: true },
  dob: { type: String, required: true },
  phone: { type: String, required: true },
});

// ✅ Prevent OverwriteModelError when Nodemon restarts
const Child = mongoose.models.Child || mongoose.model("Child", childSchema);

export default Child;
