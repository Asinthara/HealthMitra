import express from "express";
import {
  getChecklists,
  addChecklist,
  deleteChecklist,
  updateChecklistStatus, // ✅ our new function
} from "../controllers/checklistController.js";

const router = express.Router();

// Routes
router.get("/", getChecklists);
router.post("/", addChecklist);
router.put("/:id/status", updateChecklistStatus); // ✅ status update route
router.delete("/:id", deleteChecklist);

export default router;
