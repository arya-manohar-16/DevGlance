import express from "express";
import { askAssistant } from "../controllers/aiController.js";
import { protectRoute } from "../middleware/protectRoute.js";

const router = express.Router();

router.post("/ask", protectRoute, askAssistant);

export default router;
