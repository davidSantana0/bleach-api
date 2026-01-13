import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), '.env') }); 
const payload = {
    id: 1,
    role: "admin",
    name: "TestUser"
};

const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });

console.log("Meu token:", token);
