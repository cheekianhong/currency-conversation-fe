// /Users/kianhongchee/Projects/currency-conversation-fe/__tests__/lib/public-env.test.ts
import { z } from "zod";

describe("public env schema", () => {
  it("accepts NEXT_PUBLIC_API_URL", () => {
    const schema = z.object({ NEXT_PUBLIC_API_URL: z.string().url() });
    const result = schema.safeParse({ NEXT_PUBLIC_API_URL: "http://localhost:4000" });
    expect(result.success).toBe(true);
  });
});
