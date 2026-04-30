// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/controllers/health.controller.ts
import type { Request, Response } from "express";

import { ok } from "@/lib/result";

export const healthController = (_request: Request, response: Response): Response => {
  return response.status(200).json(ok({ ok: true }, 200));
};
