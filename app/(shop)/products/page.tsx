// /Users/kianhongchee/Projects/currency-conversation-fe/app/(shop)/products/page.tsx
import type { ReactNode } from "react";

import { ProductList } from "@/components/shop/product-list";
import { fetchProductsServer } from "@/services/server-api";

export const revalidate = 60;

const ProductsPage = async (): Promise<ReactNode> => {
  const products = await fetchProductsServer();
  return (
    <main className="space-y-6 py-6">
      <header>
        <h1 className="text-3xl font-semibold">Products</h1>
        <p className="mt-2 text-slate-600">Browse current catalog with ISR-enabled listing.</p>
      </header>
      <ProductList products={products} />
    </main>
  );
};

export default ProductsPage;
