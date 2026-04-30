// /Users/kianhongchee/Projects/currency-conversation-fe/app/(auth)/error.tsx
"use client";

import { useEffect, type ReactNode } from "react";

interface AuthErrorProps {
  error: Error;
  reset: () => void;
}

const AuthError = ({ error, reset }: AuthErrorProps): ReactNode => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="grid min-h-[70vh] place-items-center">
      <section className="rounded-xl border bg-white p-8">
        <h2 className="text-xl font-semibold">Auth flow error</h2>
        <button className="mt-4 rounded-md bg-teal-700 px-4 py-2 text-white" onClick={reset} type="button">
          Retry
        </button>
      </section>
    </main>
  );
};

export default AuthError;
