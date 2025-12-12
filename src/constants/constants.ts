export const INVALID_TOKEN = 403;
export const UNAUTHORIZED = 401;
export const OK_REQUEST = 200;
export const JWT_SECRET = process.env.JWT_SECRET || "SUPERsecret"; // PLS dont use this in a real world application, use a more secure secret