// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/middlewares/auth.ts
import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

import { AppError } from "@/lib/app-error";
import { env } from "@/lib/env";

export interface JwtPayload {
  sub: string;
  role: "USER" | "ADMIN";
}

export interface AuthenticatedRequest extends Request {
  user?: JwtPayload;
}

export const requireAuth = (
  request: AuthenticatedRequest,
  _response: Response,
  next: NextFunction,
): void => {
  const token = request.cookies["auth_token"];
  if (!token) {
    next(new AppError("Authentication required", 401, "UNAUTHORIZED"));
    return;
  }
  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
    request.user = payload;
    next();
  } catch {
    next(new AppError("Invalid authentication token", 401, "INVALID_TOKEN"));
  }
};
