// /Users/kianhongchee/Projects/currency-conversation-fe/services/query-keys.ts
export const queryKeys = {
  products: (page: number, pageSize: number, q?: string): readonly ["products", number, number, string] =>
    ["products", page, pageSize, q ?? ""],
  cart: (userId: string): readonly ["cart", string] => ["cart", userId],
};
