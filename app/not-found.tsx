// /Users/kianhongchee/Projects/currency-conversation-fe/app/not-found.tsx
import Link from "next/link";
import type { ReactNode } from "react";

const NotFound = (): ReactNode => {
  return (
    <main className="grid min-h-[70vh] place-items-center">
      <section className="rounded-xl border bg-white p-10 text-center">
        <h1 className="text-3xl font-semibold">Page not found</h1>
        <p className="mt-3 text-slate-600">The page does not exist or was moved.</p>
        <Link className="mt-6 inline-block rounded-md bg-teal-700 px-4 py-2 text-white" href="/products">
          Back to products
        </Link>
      </section>
    </main>
  );
};

export default NotFound;
