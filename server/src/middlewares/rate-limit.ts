// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/middlewares/rate-limit.ts
import { rateLimit } from "express-rate-limit";
import Redis from "ioredis";
import { RedisStore, type RedisReply } from "rate-limit-redis";

import { env } from "@/lib/env";

const createRedisStore = () => {
  const redisClient = new Redis(env.REDIS_URL, {
    maxRetriesPerRequest: 1,
    lazyConnect: true,
  });

  return new RedisStore({
    sendCommand: async (...args: string[]): Promise<RedisReply> => {
      const reply = await redisClient.call(args[0] ?? "PING", ...args.slice(1));
      return reply as RedisReply;
    },
  });
};

const createRateLimitStore = (): RedisStore | undefined => {
  if (env.NODE_ENV === "test") {
    return undefined;
  }

  try {
    return createRedisStore();
  } catch {
    return undefined;
  }
};

const limiterOptions: Parameters<typeof rateLimit>[0] = {
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
};

const resolvedStore = createRateLimitStore();
if (resolvedStore) {
  limiterOptions.store = resolvedStore;
}

export const apiRateLimiter = rateLimit(limiterOptions);
