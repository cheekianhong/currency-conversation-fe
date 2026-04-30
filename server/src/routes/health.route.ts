// server/src/routes/health.route.ts
import { Router } from "express";

import { healthController } from "@/controllers/health.controller";

export const healthRouter = Router();

healthRouter.get("/health", healthController);
