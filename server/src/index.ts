// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/index.ts
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";

import { env } from "@/lib/env";
import { apiRateLimiter } from "@/middlewares/rate-limit";
import { sanitizeInput } from "@/middlewares/sanitize";
import { errorHandler } from "@/middlewares/error";
import { cartRouter } from "@/routes/cart.route";
import { healthRouter } from "@/routes/health.route";
import { orderRouter } from "@/routes/order.route";
import { productRouter } from "@/routes/product.route";
import { userRouter } from "@/routes/user.route";

export const app = express();

app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
  }),
);
app.use(helmet());
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use(sanitizeInput);
app.use(apiRateLimiter);

app.use(healthRouter);
app.use("/api/v1", productRouter);
app.use("/api/v1", userRouter);
app.use("/api/v1", cartRouter);
app.use("/api/v1", orderRouter);

app.use(errorHandler);

if (env.NODE_ENV !== "test") {
  app.listen(env.PORT, () => {
    console.log(`API server listening on :${String(env.PORT)}`);
  });
}
