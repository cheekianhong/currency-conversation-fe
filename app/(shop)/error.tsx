// /Users/kianhongchee/Projects/currency-conversation-fe/app/(shop)/error.tsx
"use client";

import { useEffect, type ReactNode } from "react";

interface ShopErrorProps {
  error: Error;
  reset: () => void;
}

const ShopError = ({ error, reset }: ShopErrorProps): ReactNode => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="grid min-h-[70vh] place-items-center">
      <section className="rounded-xl border bg-white p-8">
        <h2 className="text-xl font-semibold">Shop section unavailable</h2>
        <p className="mt-2 text-sm text-slate-600">{error.message}</p>
        <button className="mt-4 rounded-md bg-teal-700 px-4 py-2 text-white" onClick={reset} type="button">
          Retry
        </button>
      </section>
    </main>
  );
};

export default ShopError;
