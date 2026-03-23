import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

import { env } from "../config.js";

export interface AuthenticatedRequest extends Request {
  userId?: string;
}

export const requireAuth = (request: AuthenticatedRequest, response: Response, next: NextFunction) => {
  const header = request.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    return response.status(401).json({ message: "Unauthorized" });
  }

  try {
    const payload = jwt.verify(header.replace("Bearer ", ""), env.JWT_SECRET) as { sub: string };
    request.userId = payload.sub;
    return next();
  } catch {
    return response.status(401).json({ message: "Invalid token" });
  }
};
