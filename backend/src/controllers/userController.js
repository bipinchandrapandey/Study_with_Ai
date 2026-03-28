import { db } from "../db/sqlite.js";
import { user } from "../db/schema.js";
import { eq } from "drizzle-orm";
import { z } from "zod";
import logger from "../utils/logger.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Validation schemas
const updateProfileSchema = z.object({
    name: z.string()
        .min(1, "Name is required")
        .max(50, "Name must be less than 50 characters")
        .trim()
        .refine(val => !/<script.*?>.*?<\/script>/gi.test(val), {
            message: "Name contains invalid characters"
        })
        .optional(),
    bio: z.string()
        .max(500, "Bio must be less than 500 characters")
        .trim()
        .refine(val => !/<script.*?>.*?<\/script>/gi.test(val), {
            message: "Bio contains invalid characters"
        })
        .optional(),
});

// Helper to delete old profile picture file
const deleteOldProfilePicture = async (imageUrl) => {
    if (!imageUrl) return;
    // Assuming imageUrl is a relative path like /uploads/profile/{filename}
    // Extract filename from URL
    const filename = path.basename(imageUrl);
    const uploadsDir = path.join(__dirname, "../../public/uploads/profile");
    const filePath = path.join(uploadsDir, filename);
    try {
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            logger.info(`Deleted old profile picture: ${filePath}`);
        }
    } catch (err) {
        logger.error(`Failed to delete old profile picture: ${err.message}`);
    }
};

// Get current user profile
export const getProfile = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const userRecord = await db.select().from(user).where(eq(user.id, userId)).get();

        if (!userRecord) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        // Remove sensitive fields
        const { emailVerified, ...profile } = userRecord;

        res.status(200).json({
            success: true,
            profile,
        });
    } catch (error) {
        logger.error(`Error fetching profile: ${error.message}`);
        next(error);
    }
};

// Update profile (name, bio)
export const updateProfile = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const validatedData = updateProfileSchema.parse(req.body);

        // Ensure email cannot be updated
        if (req.body.email) {
            return res.status(400).json({ success: false, message: "Email cannot be changed" });
        }

        const updatedData = {
            ...validatedData,
            updatedAt: new Date(),
        };

        await db.update(user).set(updatedData).where(eq(user.id, userId));

        const updatedUser = await db.select().from(user).where(eq(user.id, userId)).get();

        const { emailVerified, ...profile } = updatedUser;

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            profile,
        });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ success: false, message: "Validation error", errors: error.errors });
        }
        logger.error(`Error updating profile: ${error.message}`);
        next(error);
    }
};

// Upload profile picture
export const uploadProfilePicture = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: "No file uploaded" });
        }

        const userId = req.user.id;
        const userRecord = await db.select().from(user).where(eq(user.id, userId)).get();

        // Delete old picture if exists
        if (userRecord.image) {
            await deleteOldProfilePicture(userRecord.image);
        }

        // Construct URL for the new image
        const imageUrl = `/uploads/profile/${req.file.filename}`;

        await db.update(user).set({ image: imageUrl, updatedAt: new Date() }).where(eq(user.id, userId));

        const updatedUser = await db.select().from(user).where(eq(user.id, userId)).get();

        res.status(200).json({
            success: true,
            message: "Profile picture uploaded successfully",
            profile: {
                id: updatedUser.id,
                name: updatedUser.name,
                email: updatedUser.email,
                image: updatedUser.image,
                bio: updatedUser.bio,
            },
        });
    } catch (error) {
        logger.error(`Error uploading profile picture: ${error.message}`);
        next(error);
    }
};