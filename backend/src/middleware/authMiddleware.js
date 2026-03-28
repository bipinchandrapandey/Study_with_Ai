import { auth } from "../config/auth.js";
import { fromNodeHeaders } from "better-auth/node";

/**
 * Middleware to check if user is authenticated using better-auth.
 * Attaches user and session to req object.
 */
export const requireAuth = async (req, res, next) => {
    try {
        const session = await auth.api.getSession({
            headers: fromNodeHeaders(req.headers)
        });

        if (!session) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }

        req.user = session.user;
        req.session = session.session;
        next();
    } catch (e) {
        return res.status(401).json({ success: false, message: "Unauthorized Check Failed" });
    }
};