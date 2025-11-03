import mongoose from "mongoose";

const womanSchema = new mongoose.Schema({
  name: { type: String, required: true },
  husbandName: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  age: { type: Number, required: true },
  month: { type: String, required: true },
});

// ✅ Prevent OverwriteModelError on hot reloads
const Woman = mongoose.models.Woman || mongoose.model("Woman", womanSchema);

export default Woman;
