import express, { type Request, type Response } from "express";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import { JWT_SECRET, UNAUTHORIZED, OK_REQUEST } from "./constants/constants";
import { type AuthRequest, type MyJwtPayload } from "./interfaces/interfaces";
import { authenticateWithCookie } from "./auth/authTokenCookies";
import { MOCK_USER } from "./mock_data/user";

const app = express();

app.use(express.json());
app.use(cookieParser()); // Required for cookie-based authentication
dotenv.config();

const PORT = process.env.PORT || 3001; // Different port to avoid conflicts

// HOME ROUTE
app.get("/", (req: Request, res: Response) => {
    return res.send("Cookie-based JWT Authentication Server is running");
});

// LOGIN ROUTE - Sets JWT in httpOnly cookie (more secure against XSS)
app.post("/login-with-cookie", (req: Request, res: Response) => {
    const { username, password } = req.body;
    
    if (username !== MOCK_USER.username || password !== MOCK_USER.password) {
        return res.status(UNAUTHORIZED).json({ message: "Username or password is incorrect" });
    }
    
    const payload: MyJwtPayload = {
        userId: MOCK_USER.id,
        username: username,
    };
    
    const token = jwt.sign(payload, JWT_SECRET as string, { expiresIn: "30m" });
    
    // Set cookie with security options
    res.cookie("token", token, {
        httpOnly: true,  // Cannot be accessed via JavaScript (prevents XSS)
        secure: process.env.NODE_ENV === "production", // Only sent over HTTPS in production
        sameSite: "strict", // CSRF protection
        maxAge: 30 * 60 * 1000, // 30 minutes (matches JWT expiry)
    });
    
    return res.status(OK_REQUEST).json({ message: "Login Successful" });
});

// PROTECTED ROUTE using cookie authentication
app.get("/cookie-protected", authenticateWithCookie, (req: AuthRequest, res: Response) => {
    return res.json({
        message: "You have access via cookie!",
        user: req.user
    });
});

// LOGOUT ROUTE - Clears the cookie
app.post("/logout", (_req: Request, res: Response) => {
    res.clearCookie("token");
    return res.json({ message: "Logged out successfully" });
});

app.listen(PORT, () => {
    console.log(`Cookie-based auth server is running on port ${PORT}`);
});
