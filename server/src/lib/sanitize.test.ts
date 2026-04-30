// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/lib/sanitize.test.ts
import { sanitizeText } from "@/lib/sanitize";

describe("sanitizeText", () => {
  it("removes angle brackets", () => {
    expect(sanitizeText(" <hello> ")).toBe("hello");
  });
});
