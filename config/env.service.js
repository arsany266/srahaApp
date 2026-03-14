import dotenv from "dotenv";

dotenv.config({ path: "./config/.env" });

const mongoUrl = process.env.MONGO_URL;
const mood = process.env.MOOD;
const port = process.env.PORT;
const salt = process.env.SALT;
const jwtKey = process.env.JWT_KEY;
const jwtAdminSignature = process.env.JWT_ADMIN_SIGNATURE;
const jwtUserSignature = process.env.JWT_USER_SIGNATURE;

export const env = { port, mongoUrl, mood, salt, jwtKey, jwtAdminSignature, jwtUserSignature };

