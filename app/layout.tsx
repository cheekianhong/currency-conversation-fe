// /Users/kianhongchee/Projects/currency-conversation-fe/app/layout.tsx
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AppProviders } from "@/components/providers/app-providers";

import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Commerce Base",
  description: "Production-grade Next.js e-commerce platform base.",
};

interface RootLayoutProps {
  children: ReactNode;
}

const RootLayout = ({ children }: RootLayoutProps): ReactNode => {
  return (
    <html lang="en">
      <body>
        <AppProviders>
          <div className="mx-auto min-h-screen max-w-6xl px-4 py-6 md:px-8">{children}</div>
        </AppProviders>
      </body>
    </html>
  );
};

export default RootLayout;
