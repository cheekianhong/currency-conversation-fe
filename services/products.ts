// /Users/kianhongchee/Projects/currency-conversation-fe/services/products.ts
import { useQuery, type UseQueryResult } from "@tanstack/react-query";

import { publicEnv } from "@/lib/public-env";
import { requestJson } from "@/services/http-client";
import { queryKeys } from "@/services/query-keys";
import type { PaginatedProducts } from "@/types/product";

interface ProductQueryParams {
  page: number;
  pageSize: number;
  q?: string;
}

export const getProducts = async ({
  page,
  pageSize,
  q,
}: ProductQueryParams): Promise<PaginatedProducts> => {
  const query = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
    ...(q ? { q } : {}),
  }).toString();

  const response = await requestJson<PaginatedProducts>(`/api/v1/products?${query}`, {
    baseUrl: publicEnv.NEXT_PUBLIC_API_URL,
  });

  if (response.error || !response.data) {
    throw new Error(response.error?.message ?? "Failed to load products");
  }
  return response.data;
};

export const useProducts = ({
  page,
  pageSize,
  q,
}: ProductQueryParams): UseQueryResult<PaginatedProducts> => {
  return useQuery({
    queryKey: queryKeys.products(page, pageSize, q),
    queryFn: () => getProducts(q ? { page, pageSize, q } : { page, pageSize }),
  });
};
