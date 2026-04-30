// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/types/api.ts
export interface ApiError {
  code: string;
  message: string;
  details?: string;
}

export interface ApiResponse<TData> {
  data: TData | null;
  error: ApiError | null;
  status: number;
}
