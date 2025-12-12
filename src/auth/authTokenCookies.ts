import { type Response, type NextFunction } from "express";
import { type AuthRequest, type MyJwtPayload } from "../interfaces/interfaces";
import { INVALID_TOKEN, JWT_SECRET, UNAUTHORIZED } from "../constants/constants";
import jwt from "jsonwebtoken";

// Middleware to authenticate using cookies
export function authenticateWithCookie(
    req: AuthRequest,
    res: Response,
    next: NextFunction
) {
    const token = req.cookies?.token; // Read token from cookie
    
    if (!token) {
        return res.sendStatus(UNAUTHORIZED);
    }
    
    try {
        const decoded = jwt.verify(token, JWT_SECRET as string) as MyJwtPayload;
        req.user = decoded;
        next();
    } catch (err) {
        return res.sendStatus(INVALID_TOKEN);
    }
}