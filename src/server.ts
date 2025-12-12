import express, { type Request, type Response, type NextFunction } from "express";
import dotenv from "dotenv";
import { JWT_SECRET } from "./constants/constants";
import cookieParser from "cookie-parser";
import { type AuthRequest, type MyJwtPayload } from "./interfaces/interfaces";
import { INVALID_TOKEN, UNAUTHORIZED, OK_REQUEST } from "./constants/constants";
import { authenticateWithLocalStorage } from "./auth/authTokenLocal";
import jwt from "jsonwebtoken";
import { MOCK_USER } from "./mock_data/user";
const app = express();
app.use(express.json());
dotenv.config();

const PORT = process.env.PORT || 3000;

app.get("/", (req: Request, res:Response) => {
    res.send("Server is running");
})


// PUBLIC ROUTE, RETURNS A JWT TO ACCESS PROTECTED ROUTE. 
// YOU ALSO NEED TO SAVE IT IN LOCALSTORAGE

// localStorage.setItem('token', token);
// Authorization: Bearer ${localStorage.getItem('token')

// check out | server-using-cookies.ts | if  you want a cookie setup
app.post("/login", (req: Request, res:Response) => {
    const {username, password} = req.body;
    if (username !== MOCK_USER.username || password !== MOCK_USER.password) {
        res.status(UNAUTHORIZED)
            .json({message: "Username or password is incorrect"});
    }

    const payload: MyJwtPayload = {
        userId: MOCK_USER.id,
        username: username,
    }

    const token = jwt.sign(payload, JWT_SECRET as string, {expiresIn: "30m"});

    return res.status(OK_REQUEST).json({message: "Login Succesful", token})

})

// PROTECTED ROUTE
app.get("/you-need-access", authenticateWithLocalStorage, (req: AuthRequest, res: Response) => {
    return res.json({
        message: "You have the correct access",
        user: req.user
    })
})

// PUBLIC ROUTE ANYONE CAN ACCESS
app.get("/", (_req: Request, res: Response) => {
    res.send("Hello from the matrix");
})


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

