// /Users/kianhongchee/Projects/currency-conversation-fe/components/shop/checkout-form.tsx
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { publicEnv } from "@/lib/public-env";
import { checkoutSchema, type CheckoutSchema } from "@/lib/validations/order";
import { requestJson } from "@/services/http-client";
import type { Order } from "@/types/order";

export const CheckoutForm = (): ReactNode => {
  const [message, setMessage] = useState<string>("");
  const form = useForm<CheckoutSchema>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      shippingAddress: "",
    },
  });

  const onSubmit = async (values: CheckoutSchema): Promise<void> => {
    const response = await requestJson<Order>("/api/v1/orders/checkout", {
      baseUrl: publicEnv.NEXT_PUBLIC_API_URL,
      method: "POST",
      body: values,
    });
    if (response.error) {
      setMessage(response.error.message);
      return;
    }
    setMessage("Order placed successfully.");
    form.reset();
  };

  return (
    <form className="max-w-lg space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="space-y-2">
        <Label htmlFor="shippingAddress">Shipping address</Label>
        <Input id="shippingAddress" {...form.register("shippingAddress")} />
      </div>
      {message ? <p className="text-sm text-slate-700">{message}</p> : null}
      <Button disabled={form.formState.isSubmitting} type="submit">
        {form.formState.isSubmitting ? "Placing order..." : "Place order"}
      </Button>
    </form>
  );
};
