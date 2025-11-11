import express from "express";
import {
  getChildren,
  addChild,
  deleteChild,
  updateChild,
} from "../controllers/childController.js";

const router = express.Router();

router.get("/", getChildren);
router.post("/", addChild);
router.put("/:id", updateChild);
router.delete("/:id", deleteChild);

export default router;
