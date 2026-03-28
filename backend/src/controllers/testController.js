import { db } from "../db/sqlite.js";
import { test, question, result } from "../db/schema.js";
import { eq, and, desc } from "drizzle-orm";
import { z } from "zod";
import logger from "../utils/logger.js";

// Validation schemas
const createTestSchema = z.object({
    title: z.string().min(1, "Title is required"),
    topic: z.string().optional(),
    difficulty: z.enum(["easy", "medium", "hard"]),
    totalQuestions: z.number().int().positive(),
    timeLimit: z.number().int().positive().optional(),
});

const updateTestSchema = z.object({
    title: z.string().min(1).optional(),
    topic: z.string().optional(),
    difficulty: z.enum(["easy", "medium", "hard"]).optional(),
    status: z.enum(["draft", "in_progress", "completed", "archived"]).optional(),
    score: z.number().int().min(0).max(100).optional(),
});

const submitAnswerSchema = z.object({
    questionId: z.string(),
    userAnswer: z.string(),
});

// Create a new test
export const createTest = async (req, res, next) => {
    try {
        const { title, topic, difficulty, totalQuestions, timeLimit } = createTestSchema.parse(req.body);
        const userId = req.user.id;

        const newTest = {
            id: crypto.randomUUID(),
            userId,
            title,
            topic,
            difficulty,
            totalQuestions,
            timeLimit,
            score: null,
            status: "draft",
            createdAt: new Date(),
            completedAt: null,
        };

        await db.insert(test).values(newTest);

        res.status(201).json({
            success: true,
            data: newTest,
        });
    } catch (error) {
        logger.error("Error creating test:", error);
        next(error);
    }
};

// Get all tests for the authenticated user
export const getTests = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const tests = await db
            .select()
            .from(test)
            .where(eq(test.userId, userId))
            .orderBy(desc(test.createdAt));

        res.status(200).json({
            success: true,
            data: tests,
        });
    } catch (error) {
        logger.error("Error fetching tests:", error);
        next(error);
    }
};

// Get a single test by ID with its questions
export const getTest = async (req, res, next) => {
    try {
        const { testId } = req.params;
        const userId = req.user.id;

        const testRecord = await db
            .select()
            .from(test)
            .where(and(eq(test.id, testId), eq(test.userId, userId)))
            .limit(1);

        if (!testRecord.length) {
            return res.status(404).json({
                success: false,
                message: "Test not found",
            });
        }

        const questions = await db
            .select()
            .from(question)
            .where(eq(question.testId, testId))
            .orderBy(question.order);

        res.status(200).json({
            success: true,
            data: {
                ...testRecord[0],
                questions,
            },
        });
    } catch (error) {
        logger.error("Error fetching test:", error);
        next(error);
    }
};

// Update a test
export const updateTest = async (req, res, next) => {
    try {
        const { testId } = req.params;
        const userId = req.user.id;
        const updates = updateTestSchema.parse(req.body);

        const existing = await db
            .select()
            .from(test)
            .where(and(eq(test.id, testId), eq(test.userId, userId)))
            .limit(1);

        if (!existing.length) {
            return res.status(404).json({
                success: false,
                message: "Test not found",
            });
        }

        await db
            .update(test)
            .set({ ...updates, updatedAt: new Date() })
            .where(eq(test.id, testId));

        const updated = await db
            .select()
            .from(test)
            .where(eq(test.id, testId))
            .limit(1);

        res.status(200).json({
            success: true,
            data: updated[0],
        });
    } catch (error) {
        logger.error("Error updating test:", error);
        next(error);
    }
};

// Delete a test
export const deleteTest = async (req, res, next) => {
    try {
        const { testId } = req.params;
        const userId = req.user.id;

        const existing = await db
            .select()
            .from(test)
            .where(and(eq(test.id, testId), eq(test.userId, userId)))
            .limit(1);

        if (!existing.length) {
            return res.status(404).json({
                success: false,
                message: "Test not found",
            });
        }

        await db.delete(test).where(eq(test.id, testId));

        res.status(200).json({
            success: true,
            message: "Test deleted",
        });
    } catch (error) {
        logger.error("Error deleting test:", error);
        next(error);
    }
};

// Submit a test result
export const submitResult = async (req, res, next) => {
    try {
        const { testId } = req.params;
        const userId = req.user.id;
        const { totalQuestions, correctAnswers, score, timeSpent } = req.body;

        const newResult = {
            id: crypto.randomUUID(),
            testId,
            userId,
            totalQuestions,
            correctAnswers,
            score,
            timeSpent,
            createdAt: new Date(),
        };

        await db.insert(result).values(newResult);

        // Update test status to completed
        await db
            .update(test)
            .set({ status: "completed", score, completedAt: new Date() })
            .where(eq(test.id, testId));

        res.status(201).json({
            success: true,
            data: newResult,
        });
    } catch (error) {
        logger.error("Error submitting result:", error);
        next(error);
    }
};

// Get results for a user
export const getResults = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const results = await db
            .select()
            .from(result)
            .where(eq(result.userId, userId))
            .orderBy(desc(result.createdAt));

        res.status(200).json({
            success: true,
            data: results,
        });
    } catch (error) {
        logger.error("Error fetching results:", error);
        next(error);
    }
};