// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/controllers/user.controller.ts
import type { Request, Response } from "express";

import { ok } from "@/lib/result";
import { registerUser } from "@/services/user.service";

export const registerController = async (request: Request, response: Response): Promise<Response> => {
  const user = await registerUser(request.body as { email: string; name: string; password: string });
  return response.status(201).json(ok(user, 201));
};
