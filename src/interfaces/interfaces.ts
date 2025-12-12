import type { Request } from "express";
import { type JwtPayload } from "jsonwebtoken";

export interface MyJwtPayload  extends JwtPayload {
    userId: number
    username: string;
};

export interface AuthRequest extends Request {
    user?: MyJwtPayload; 
}
