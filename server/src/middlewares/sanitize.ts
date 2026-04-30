// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/middlewares/sanitize.ts
import type { NextFunction, Request, Response } from "express";

import { sanitizeText } from "@/lib/sanitize";

const sanitizeUnknown = (value: unknown): unknown => {
  if (typeof value === "string") return sanitizeText(value);
  if (Array.isArray(value)) return value.map((item) => sanitizeUnknown(item));
  if (value && typeof value === "object") {
    return Object.entries(value).reduce<Record<string, unknown>>((acc, [key, nested]) => {
      acc[key] = sanitizeUnknown(nested);
      return acc;
    }, {});
  }
  return value;
};

export const sanitizeInput = (request: Request, _response: Response, next: NextFunction): void => {
  request.body = sanitizeUnknown(request.body);
  next();
};
