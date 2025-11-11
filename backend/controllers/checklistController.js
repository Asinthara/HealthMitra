import Checklist from "../models/Checklist.js";
import Child from "../models/Child.js";
import Woman from "../models/Woman.js";

// ✅ Get all checklist items (optionally filtered by member)
export const getChecklists = async (req, res) => {
  try {
    const { memberType, memberId } = req.query;
    const filter = {};
    if (memberType) filter.memberType = memberType;
    if (memberId) filter.memberId = memberId;

    const checklists = await Checklist.find(filter).sort({ createdAt: -1 });
    res.json(checklists);
  } catch (error) {
    console.error("Error fetching checklists:", error);
    res.status(500).json({ message: "Error fetching checklists" });
  }
};

// ✅ Add new vaccination/checkup item
export const addChecklist = async (req, res) => {
  try {
    const { memberType, memberId, vaccinationName, status } = req.body;

    if (!memberType || !memberId || !vaccinationName)
      return res.status(400).json({ message: "Missing required fields" });

    // Validate member exists
    const member =
      memberType === "child"
        ? await Child.findById(memberId)
        : await Woman.findById(memberId);

    if (!member) return res.status(404).json({ message: "Member not found" });

    const newChecklist = new Checklist({
      memberType,
      memberId,
      vaccinationName,
      status: status || "pending",
    });

    await newChecklist.save();
    res.status(201).json({ message: "Checklist item added", checklist: newChecklist });
  } catch (error) {
    console.error("Error adding checklist:", error);
    res.status(500).json({ message: "Error adding checklist" });
  }
};


// ✅ Update checklist status manually (pending or completed)
export const updateChecklistStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const checklist = await Checklist.findById(req.params.id);
    if (!checklist) return res.status(404).json({ message: "Checklist not found" });

    checklist.status = status;
    await checklist.save();

    res.json({ message: "Status updated successfully", checklist });
  } catch (error) {
    console.error("Error updating checklist status:", error);
    res.status(500).json({ message: "Error updating checklist status" });
  }
};

// ✅ Delete checklist
export const deleteChecklist = async (req, res) => {
  try {
    const checklist = await Checklist.findById(req.params.id);
    if (!checklist) return res.status(404).json({ message: "Checklist not found" });

    await checklist.deleteOne();
    res.json({ message: "Checklist deleted" });
  } catch (error) {
    console.error("Error deleting checklist:", error);
    res.status(500).json({ message: "Error deleting checklist" });
  }
};
