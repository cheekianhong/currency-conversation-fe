// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/validations/auth.ts
import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2).max(80),
  password: z.string().min(8).max(128),
});
