import { type Response, type NextFunction } from "express";
import { type AuthRequest, type MyJwtPayload } from "../interfaces/interfaces";
import { INVALID_TOKEN, JWT_SECRET, UNAUTHORIZED } from "../constants/constants";
import jwt from "jsonwebtoken";

export function authenticateWithLocalStorage (
    req: AuthRequest,
    res: Response, 
    next: NextFunction
) {
    const authHeader =req.headers["authorization"]; // bearer
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.sendStatus(UNAUTHORIZED);
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET as string) as MyJwtPayload;
        req.user = decoded;
        next();
    } catch (err) {
        return res.sendStatus(INVALID_TOKEN) // 
    }
}

