// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/middlewares/error.ts
import type { NextFunction, Request, Response } from "express";

import { AppError } from "@/lib/app-error";
import { fail } from "@/lib/result";

export const errorHandler = (
  error: unknown,
  _request: Request,
  response: Response,
  next: NextFunction,
): Response => {
  void next;
  if (error instanceof AppError) {
    const details = error.details;
    return response.status(error.statusCode).json(
      fail(
        {
          code: error.code,
          message: error.message,
          ...(details ? { details } : {}),
        },
        error.statusCode,
      ),
    );
  }
  return response
    .status(500)
    .json(fail({ code: "INTERNAL_SERVER_ERROR", message: "Unexpected server error" }, 500));
};
