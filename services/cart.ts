// /Users/kianhongchee/Projects/currency-conversation-fe/services/cart.ts
import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from "@tanstack/react-query";

import { addToCartSchema } from "@/lib/validations/cart";
import { publicEnv } from "@/lib/public-env";
import { requestJson } from "@/services/http-client";
import { queryKeys } from "@/services/query-keys";
import type { CartSummary } from "@/types/cart";

export const getCart = async (): Promise<CartSummary> => {
  const response = await requestJson<CartSummary>("/api/v1/cart", {
    baseUrl: publicEnv.NEXT_PUBLIC_API_URL,
  });
  if (response.error || !response.data) {
    throw new Error(response.error?.message ?? "Failed to load cart");
  }
  return response.data;
};

export const useCart = (userId: string): UseQueryResult<CartSummary> => {
  return useQuery({
    queryKey: queryKeys.cart(userId),
    queryFn: () => getCart(),
    enabled: userId.length > 0,
  });
};

interface AddToCartInput {
  userId: string;
  productId: string;
  quantity: number;
}

export const useAddToCart = (): UseMutationResult<CartSummary, Error, AddToCartInput> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ productId, quantity }) => {
      const validated = addToCartSchema.parse({ productId, quantity });
      const response = await requestJson<CartSummary>("/api/v1/cart", {
        baseUrl: publicEnv.NEXT_PUBLIC_API_URL,
        method: "POST",
        body: validated,
      });
      if (response.error || !response.data) {
        throw new Error(response.error?.message ?? "Failed to add item");
      }
      return response.data;
    },
    onMutate: async ({ userId, productId, quantity }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.cart(userId) });
      const previous = queryClient.getQueryData<CartSummary>(queryKeys.cart(userId));
      if (previous) {
        queryClient.setQueryData<CartSummary>(queryKeys.cart(userId), {
          ...previous,
          items: previous.items.map((item) =>
            item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item,
          ),
        });
      }
      return previous;
    },
    onError: (_error, variables, context) => {
      if (context) {
        queryClient.setQueryData(queryKeys.cart(variables.userId), context);
      }
    },
    onSuccess: (data, variables) => {
      queryClient.setQueryData(queryKeys.cart(variables.userId), data);
    },
  });
};
