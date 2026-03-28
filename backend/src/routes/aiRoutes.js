import express from 'express';
import { generateTest } from '../controllers/aiController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

// Protect this route
// router.post('/generate-test', requireAuth, generateTest);
router.post('/generate-test', generateTest);

export default router;
