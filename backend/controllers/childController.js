import Child from "../models/Child.js";

// ➕ Add a new child
export const addChild = async (req, res) => {
  try {
    const { name, guardianName, age, dob, phone } = req.body;

    if (!name || !guardianName || !age || !dob || !phone) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newChild = new Child({
      name,
      guardianName,
      age,
      dob,
      phone,
    });

    await newChild.save();
    res.status(201).json({ message: "Child added successfully", child: newChild });
  } catch (error) {
    console.error("Error adding child:", error);
    res.status(500).json({ message: "Server error while adding child" });
  }
};

// 📋 Get all children
export const getChildren = async (req, res) => {
  try {
    const children = await Child.find();
    res.json(children);
  } catch (error) {
    console.error("Error fetching children:", error);
    res.status(500).json({ message: "Server error while fetching children" });
  }
};

// 🗑️ Delete a child by ID
export const deleteChild = async (req, res) => {
  try {
    const child = await Child.findByIdAndDelete(req.params.id);

    if (!child) {
      return res.status(404).json({ message: "Child not found" });
    }

    res.json({ message: "Child deleted successfully" });
  } catch (error) {
    console.error("Error deleting child:", error);
    res.status(500).json({ message: "Server error while deleting child" });
  }
};

// ✏️ (Optional) Update child info
export const updateChild = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, guardianName, age, dob, phone } = req.body;

    const updatedChild = await Child.findByIdAndUpdate(
      id,
      { name, guardianName, age, dob, phone },
      { new: true }
    );

    if (!updatedChild) {
      return res.status(404).json({ message: "Child not found" });
    }

    res.json({ message: "Child updated successfully", child: updatedChild });
  } catch (error) {
    console.error("Error updating child:", error);
    res.status(500).json({ message: "Server error while updating child" });
  }
};
