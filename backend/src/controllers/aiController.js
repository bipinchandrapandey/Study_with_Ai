import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import logger from "../utils/logger.js";

// Validation Schema
const generateTestSchema = z.object({
    prompt: z.string().min(1, "Prompt is required"),
});

// JSON Validation Schema for AI Output
import Ajv from "ajv";
const testSchema = {
    type: "array",
    items: {
        type: "object",
        properties: {
            stem: { type: "string" },
            options: { type: "array", items: { type: "string" } },
            answer: {},
            hint: { type: "string" },
        },
        required: ["stem", "answer", "options"],
        additionalProperties: false,
    },
    minItems: 1,
};
const ajv = new Ajv({ allErrors: true, strict: false });
const validateTest = ajv.compile(testSchema);

// Gemini Client
let client = null;

function getClient() {
    if (client) return client;
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
    if (!GEMINI_API_KEY) {
        logger.error("GEMINI_API_KEY is not set. API will fail.");
        return null;
    }
    client = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
    return client;
}

// Helper: Extract JSON
function extractJsonFromText(text) {
    if (!text || typeof text !== "string") return null;

    let cleanText = text.trim();
    const jsonFenceStart = "```json";
    const jsonFenceEnd = "```";

    if (cleanText.startsWith(jsonFenceStart)) {
        cleanText = cleanText.substring(jsonFenceStart.length).trim();
    }
    if (cleanText.endsWith(jsonFenceEnd)) {
        cleanText = cleanText
            .substring(0, cleanText.length - jsonFenceEnd.length)
            .trim();
    }
    try {
        return JSON.parse(cleanText);
    } catch (e) {
        const arrMatch = cleanText.match(/\[[\s\S]*\]/);
        if (arrMatch) {
            try {
                return JSON.parse(arrMatch[0]);
            } catch { }
        }
        return null;
    }
}

export const generateTest = async (req, res, next) => {
    try {
        // 1. Input Validation
        const { prompt } = generateTestSchema.parse(req.body);

        const aiClient = getClient();
        if (!aiClient) {
            throw new Error("Server is not configured with API key.");
        }

        // 2. AI Call
        const response = await aiClient.models.generateContent({
            model: "gemini-2.5-flash",
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            config: {
                systemInstruction:
                    "You are a JSON generation engine. Your ONLY response must be a single JSON array of questions. Each question must have the following exact keys: 'stem' (the question text), 'options' (array of strings), 'answer' (the correct option), and optionally 'hint' (string). Example: [{ \"stem\": \"What is 2+2?\", \"options\": [\"3\", \"4\", \"5\"], \"answer\": \"4\", \"hint\": \"Count your fingers\" }]. DO NOT use any other keys like 'question'.",
                responseMimeType: "application/json",
                temperature: 0.2,
                maxOutputTokens: 20000,
            },
        });

        // 3. Output Processing
        let modelText = response?.text || null;
        if (!modelText) {
            modelText = response?.text || JSON.stringify(response);
        }

        const parsed = extractJsonFromText(modelText);

        if (!parsed) {
            return res.status(500).json({
                success: false,
                message: "Failed to parse AI response",
                raw: modelText
            });
        }

        const valid = validateTest(parsed);
        if (!valid) {
            return res.status(500).json({
                success: false,
                message: "AI response invalid schema",
                errors: validateTest.errors
            });
        }

        return res.status(200).json({ success: true, test: parsed });

    } catch (error) {
        next(error); // Pass to global error handler
    }
};
