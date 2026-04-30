// /Users/kianhongchee/Projects/currency-conversation-fe/app/(auth)/register/page.tsx
import type { ReactNode } from "react";

import { RegisterForm } from "@/components/auth/register-form";

const RegisterPage = (): ReactNode => {
  return (
    <main className="py-10">
      <RegisterForm />
    </main>
  );
};

export default RegisterPage;
