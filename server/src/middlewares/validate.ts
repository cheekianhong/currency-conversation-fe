// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/middlewares/validate.ts
import type { NextFunction, Request, Response } from "express";
import type { AnyZodObject } from "zod";

import { AppError } from "@/lib/app-error";

export const validateBody = (schema: AnyZodObject) => {
  return (request: Request, _response: Response, next: NextFunction): void => {
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      const message = parsed.error.errors.map((error) => error.message).join("; ");
      next(new AppError("Invalid request payload", 400, "VALIDATION_ERROR", message));
      return;
    }
    request.body = parsed.data;
    next();
  };
};
