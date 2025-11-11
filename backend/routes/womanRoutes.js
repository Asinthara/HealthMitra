import express from "express";
import { getWomen, addWoman, deleteWoman } from "../controllers/womenController.js";

const router = express.Router();

router.get("/", getWomen);
router.post("/", addWoman);
router.delete("/:id", deleteWoman);

export default router;
