// /Users/kianhongchee/Projects/currency-conversation-fe/components/auth/register-form.tsx
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { requestJson } from "@/services/http-client";
import { publicEnv } from "@/lib/public-env";
import { registerSchema, type RegisterSchema } from "@/lib/validations/auth";
import type { AuthUser } from "@/types/auth";

export const RegisterForm = (): ReactNode => {
  const [message, setMessage] = useState<string>("");
  const form = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      name: "",
      password: "",
    },
  });

  const onSubmit = async (values: RegisterSchema): Promise<void> => {
    const response = await requestJson<AuthUser>("/api/v1/users/register", {
      baseUrl: publicEnv.NEXT_PUBLIC_API_URL,
      method: "POST",
      body: values,
    });
    if (response.error) {
      setMessage(response.error.message);
      return;
    }
    setMessage("Account created. You can now login.");
    form.reset();
  };

  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader>
        <CardTitle>Create account</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" {...form.register("name")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...form.register("email")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" {...form.register("password")} />
          </div>
          {message ? <p className="text-sm text-slate-700">{message}</p> : null}
          <Button className="w-full" disabled={form.formState.isSubmitting} type="submit">
            {form.formState.isSubmitting ? "Creating..." : "Create account"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
