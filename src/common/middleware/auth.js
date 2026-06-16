import jwt from "jsonwebtoken";
import { decodedToken } from "../utils/token.js";
import { getEnv } from "../../../config/env.service.js";

export const auth = (req, res, next) => {
  try {
    const { authorization } = req.headers;
    if (!authorization) {
      return res.status(401).json({
        message: "Token is required",
      });
    }
    const token = decodedToken(authorization, getEnv("JWT_SECRET"));
    req.user = token;
    next();
  } catch (error) {
    return res.status(401).json({
      message: error.message,
    });
  }
};
