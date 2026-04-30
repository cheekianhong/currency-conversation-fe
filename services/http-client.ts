// /Users/kianhongchee/Projects/currency-conversation-fe/services/http-client.ts
import type { ApiResponse } from "@/types/api";

interface RequestOptions {
  method?: "GET" | "POST" | "DELETE" | "PATCH";
  body?: unknown;
  baseUrl: string;
  headers?: HeadersInit;
  credentials?: RequestCredentials;
}

export const requestJson = async <TData>(
  path: string,
  options: RequestOptions,
): Promise<ApiResponse<TData>> => {
  const init: RequestInit = {
    method: options.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    credentials: options.credentials ?? "include",
    cache: "no-store",
  };

  if (options.body !== undefined) {
    init.body = JSON.stringify(options.body);
  }

  const response = await fetch(`${options.baseUrl}${path}`, init);

  const payload = (await response.json()) as ApiResponse<TData>;
  return payload;
};
