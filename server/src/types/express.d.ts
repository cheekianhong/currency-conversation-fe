// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/types/express.d.ts
import type { JwtPayload } from "@/middlewares/auth";

declare module "express-serve-static-core" {
  interface Request {
    user?: JwtPayload;
  }
}

export {};
