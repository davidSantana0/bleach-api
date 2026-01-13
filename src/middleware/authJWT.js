import jwt from "jsonwebtoken";
import errorResponse from "../utils/errorCodes/errorResponse.js";
import ERROR from "../utils/errorCodes/common.js";
import MESSAGE from "../utils/messages.js";
import { configDotenv } from "dotenv";

configDotenv();

export default function authJWT(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return errorResponse(res, 401, ERROR.UNAUTHORIZED, MESSAGE.UNAUTHORIZED);
  }

  const [type, token] = authHeader.split(" ");

  if (type !== "Bearer" || !token) {
    return errorResponse(res, 401, ERROR.UNAUTHORIZED, MESSAGE.UNAUTHORIZED);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    
    req.user = {
      id: decoded.id,
      role: decoded.role,
    };

    next();
  } catch (err) {
    return errorResponse(res, 401, ERROR.UNAUTHORIZED, MESSAGE.UNAUTHORIZED);
  }
}
