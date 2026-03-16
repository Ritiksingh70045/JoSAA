import express from "express";
import { addCutoff, filterCutoffs } from "../controllers/cutoffController.js";

const router = express.Router();

router.post("/add", addCutoff);
router.post("/filter", filterCutoffs);

export default router;
