// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/lib/sanitize.ts
export const sanitizeText = (input: string): string => {
  return input.replace(/[<>]/g, "").trim();
};
