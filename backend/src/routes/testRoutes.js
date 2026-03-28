import express from "express";
import { requireAuth } from "../middleware/authMiddleware.js";
import {
    createTest,
    getTests,
    getTest,
    updateTest,
    deleteTest,
    submitResult,
    getResults,
} from "../controllers/testController.js";

const router = express.Router();

// All routes require authentication
router.use(requireAuth);

router.post("/tests", createTest);
router.get("/tests", getTests);
router.get("/tests/:testId", getTest);
router.put("/tests/:testId", updateTest);
router.delete("/tests/:testId", deleteTest);
router.post("/tests/:testId/results", submitResult);
router.get("/results", getResults);

export default router;