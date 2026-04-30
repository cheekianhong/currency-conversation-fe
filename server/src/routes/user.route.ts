// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/routes/user.route.ts
import { Router } from "express";

import { registerController } from "@/controllers/user.controller";
import { asyncHandler } from "@/lib/async-handler";
import { validateBody } from "@/middlewares/validate";
import { registerSchema } from "@/validations/auth";

export const userRouter = Router();

userRouter.post("/users/register", validateBody(registerSchema), asyncHandler(registerController));
