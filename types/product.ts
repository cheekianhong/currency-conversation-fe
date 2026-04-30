// /Users/kianhongchee/Projects/currency-conversation-fe/types/product.ts
export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  priceCents: number;
  inventory: number;
  imageUrl: string;
}

export interface PaginatedProducts {
  items: Product[];
  page: number;
  pageSize: number;
  total: number;
}
