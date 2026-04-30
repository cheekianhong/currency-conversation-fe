// /Users/kianhongchee/Projects/currency-conversation-fe/app/error.tsx
"use client";

import { useEffect, type ReactNode } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const ErrorPage = ({ error, reset }: ErrorProps): ReactNode => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="grid min-h-[70vh] place-items-center">
      <section className="w-full max-w-lg rounded-xl border bg-white p-8">
        <h2 className="text-2xl font-semibold">Something went wrong</h2>
        <p className="mt-2 text-sm text-slate-600">{error.message}</p>
        <button className="mt-5 rounded-md bg-teal-700 px-4 py-2 text-white" onClick={reset} type="button">
          Retry
        </button>
      </section>
    </main>
  );
};

export default ErrorPage;
