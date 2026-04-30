// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/lib/async-handler.ts
import type { NextFunction, Request, RequestHandler, Response } from "express";

export const asyncHandler = (
  handler: (request: Request, response: Response, next: NextFunction) => Promise<Response | void>,
): RequestHandler => {
  return (request, response, next) => {
    void handler(request, response, next).catch(next);
  };
};
