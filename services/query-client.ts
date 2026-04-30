// /Users/kianhongchee/Projects/currency-conversation-fe/services/query-client.ts
import { QueryClient } from "@tanstack/react-query";

export const createQueryClient = (): QueryClient => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        retry: 1,
      },
      mutations: {
        retry: 0,
      },
    },
  });
};
