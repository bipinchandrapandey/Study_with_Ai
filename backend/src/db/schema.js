import { sqliteTable, text, integer, blob } from "drizzle-orm/sqlite-core";

export const user = sqliteTable("user", {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull().unique(),
    emailVerified: integer("email_verified", { mode: "boolean" }).notNull(),
    image: text("image"),
    bio: text("bio"),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});

export const session = sqliteTable("session", {
    id: text("id").primaryKey(),
    expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
    token: text("token").notNull().unique(),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id").notNull().references(() => user.id)
});

export const account = sqliteTable("account", {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id").notNull().references(() => user.id),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: integer("access_token_expires_at", { mode: "timestamp" }),
    refreshTokenExpiresAt: integer("refresh_token_expires_at", { mode: "timestamp" }),
    scope: text("scope"),
    password: text("password"),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp" }).notNull()
});

export const verification = sqliteTable("verification", {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
    createdAt: integer("created_at", { mode: "timestamp" }),
    updatedAt: integer("updated_at", { mode: "timestamp" })
});

// New tables for MockGen application

export const test = sqliteTable("test", {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull().references(() => user.id),
    title: text("title").notNull(),
    topic: text("topic"),
    difficulty: text("difficulty").notNull(), // 'easy', 'medium', 'hard'
    totalQuestions: integer("total_questions").notNull(),
    timeLimit: integer("time_limit"), // in minutes
    score: integer("score"), // final score percentage
    status: text("status").notNull().default("draft"), // 'draft', 'in_progress', 'completed', 'archived'
    createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
    completedAt: integer("completed_at", { mode: "timestamp" }),
});

export const question = sqliteTable("question", {
    id: text("id").primaryKey(),
    testId: text("test_id").notNull().references(() => test.id),
    stem: text("stem").notNull(),
    options: blob("options", { mode: "json" }).notNull(), // JSON array of strings
    correctAnswer: text("correct_answer").notNull(),
    hint: text("hint"),
    explanation: text("explanation"),
    userAnswer: text("user_answer"),
    isCorrect: integer("is_correct", { mode: "boolean" }),
    order: integer("order").notNull(),
});

export const result = sqliteTable("result", {
    id: text("id").primaryKey(),
    testId: text("test_id").notNull().references(() => test.id),
    userId: text("user_id").notNull().references(() => user.id),
    totalQuestions: integer("total_questions").notNull(),
    correctAnswers: integer("correct_answers").notNull(),
    score: integer("score").notNull(), // percentage
    timeSpent: integer("time_spent"), // in seconds
    createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});
