// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/lib/result.ts
import type { ApiError, ApiResponse } from "@/types/api";

export const ok = <TData>(data: TData, status = 200): ApiResponse<TData> => {
  return { data, error: null, status };
};

export const fail = (error: ApiError, status = 400): ApiResponse<null> => {
  return { data: null, error, status };
};
