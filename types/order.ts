// /Users/kianhongchee/Projects/currency-conversation-fe/types/order.ts
export interface CheckoutInput {
  shippingAddress: string;
}

export interface Order {
  id: string;
  userId: string;
  totalCents: number;
  status: "PENDING" | "PAID" | "CANCELLED";
  shippingAddress: string;
}
