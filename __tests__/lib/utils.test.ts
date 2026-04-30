// /Users/kianhongchee/Projects/currency-conversation-fe/__tests__/lib/utils.test.ts
import { cn } from "@/lib/utils";

describe("cn", () => {
  it("merges classes correctly", () => {
    expect(cn("px-2", "px-4", "text-sm")).toBe("px-4 text-sm");
  });
});
