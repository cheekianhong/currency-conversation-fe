// /Users/kianhongchee/Projects/currency-conversation-fe/app/(auth)/login/page.tsx
import type { ReactNode } from "react";

import { LoginForm } from "@/components/auth/login-form";

const LoginPage = (): ReactNode => {
  return (
    <main className="py-10">
      <LoginForm />
    </main>
  );
};

export default LoginPage;
