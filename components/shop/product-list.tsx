// /Users/kianhongchee/Projects/currency-conversation-fe/components/shop/product-list.tsx
import Image from "next/image";
import type { PaginatedProducts } from "@/types/product";

interface ProductListProps {
  products: PaginatedProducts;
}

export const ProductList = ({ products }: ProductListProps): JSX.Element => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.items.map((product) => (
        <article className="rounded-xl border bg-white p-4" key={product.id}>
          <Image
            alt={product.name}
            className="h-40 w-full rounded-md object-cover"
            height={160}
            src={product.imageUrl}
            width={320}
          />
          <h3 className="mt-3 text-lg font-semibold">{product.name}</h3>
          <p className="mt-1 text-sm text-slate-600">{product.description}</p>
          <p className="mt-3 font-medium">${(product.priceCents / 100).toFixed(2)}</p>
        </article>
      ))}
    </div>
  );
};
