import Woman from "../models/Woman.js";

// ✅ Get all women
export const getWomen = async (req, res) => {
  try {
    const women = await Woman.find();
    res.json(women);
  } catch (error) {
    console.error("Error fetching women:", error);
    res.status(500).json({ message: "Error fetching women" });
  }
};

// ✅ Add a new woman
export const addWoman = async (req, res) => {
  try {
    const { name, husbandName, phone, address, age, month } = req.body;

    const newWoman = new Woman({
      name,
      husbandName,
      phone,
      address,
      age,
      month,
    });

    await newWoman.save();
    res.status(201).json({ message: "Woman added successfully" });
  } catch (error) {
    console.error("Error adding woman:", error);
    res.status(500).json({ message: "Error adding woman" });
  }
};

// ✅ Delete a woman
export const deleteWoman = async (req, res) => {
  try {
    const woman = await Woman.findByIdAndDelete(req.params.id);
    if (!woman) {
      return res.status(404).json({ message: "Woman not found" });
    }
    res.json({ message: "Woman deleted successfully" });
  } catch (error) {
    console.error("Error deleting woman:", error);
    res.status(500).json({ message: "Error deleting woman" });
  }
};
