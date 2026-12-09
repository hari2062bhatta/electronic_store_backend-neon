import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import appError from "../utils/appError.js";
import type { AuthUser } from "../types/user.types.js";

const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies?.access_token;
  if (!token) {
    throw new appError("Please login first", 401);
  }

  const secret = process.env.ACCESS_SECRET;
  if (!secret) {
    throw new appError("Server misconfiguration", 500);
  }

  try {
    const decoded = jwt.verify(token, secret) as AuthUser;
    req.user = { id: decoded.id, role: decoded.role };
    console.log("passed middlewaers")
    next();
  } catch {
    throw new appError("Invalid or expired token", 401);
  }
};

export default authMiddleware;