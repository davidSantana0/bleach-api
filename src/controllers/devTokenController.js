import jwt from "jsonwebtoken";
import { configDotenv } from "dotenv";

configDotenv();

export default function devTokenController(req, res) {
  if (process.env.NODE_ENV === "production") {
    return res.status(404).json({ message: "Not found" });
  }

  const { id = 1, role = "admin" } = req.body;

  const token = jwt.sign(
    { id, role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  return res.json({
    token,
    expiresIn: "1h",
  });
}
