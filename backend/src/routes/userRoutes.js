import express from "express";
import { requireAuth } from "../middleware/authMiddleware.js";
import { uploadProfilePicture } from "../middleware/uploadMiddleware.js";
import {
    getProfile,
    updateProfile,
    uploadProfilePicture as uploadProfilePictureHandler,
} from "../controllers/userController.js";

const router = express.Router();

// All routes require authentication
router.use(requireAuth);

// Get current user profile
router.get("/profile", getProfile);

// Update profile (name, bio)
router.put("/profile", updateProfile);

// Upload profile picture
router.post("/profile/picture", uploadProfilePicture, uploadProfilePictureHandler);

export default router;