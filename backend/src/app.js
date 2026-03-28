import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import morgan from 'morgan';
import { toNodeHandler } from "better-auth/node";
import { auth } from './config/auth.js';
import errorHandler from './middleware/errorHandler.js';
import aiRoutes from './routes/aiRoutes.js';
import testRoutes from './routes/testRoutes.js';
import userRoutes from './routes/userRoutes.js';
import logger from './utils/logger.js';

const app = express();
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

// 1. Security & Infrastructure Middleware
app.use(helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
}));
app.use(cors({
    origin: [FRONTEND_URL, "http://localhost:5173", "http://localhost:5174"],
    credentials: true, // Required for cookies (BetterAuth)
}));

// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 100, // Limit each IP to 100 requests per windowMs
    standardHeaders: true,
    legacyHeaders: false,
});
app.use(limiter);

// Logging
app.use(morgan('combined', { stream: { write: message => logger.info(message.trim()) } }));
app.use(express.json({ limit: "10mb" })); // Increased limit for large payloads if necessary

// Serve static files (uploads)
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsPath = path.join(__dirname, '../public/uploads');
app.use('/uploads', express.static(uploadsPath));

// 2. Auth Routes (BetterAuth)
app.all("/api/auth/*path", toNodeHandler(auth));

// 3. Application Routes
app.use('/api', aiRoutes);
app.use('/api', testRoutes);
app.use('/api', userRoutes);

// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

// 4. Global Error Handler (Must be last)
app.use(errorHandler);

export default app;
