// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/services/user.service.ts
import bcrypt from "bcryptjs";
import type { User } from "@prisma/client";

import { AppError } from "@/lib/app-error";
import { prisma } from "@/lib/prisma";

interface RegisterUserInput {
  email: string;
  name: string;
  password: string;
}

export const registerUser = async (input: RegisterUserInput): Promise<Pick<User, "id" | "email" | "name" | "role">> => {
  const existingUser = await prisma.user.findUnique({ where: { email: input.email }, select: { id: true } });
  if (existingUser) {
    throw new AppError("Email is already in use", 409, "EMAIL_EXISTS");
  }

  const passwordHash = await bcrypt.hash(input.password, 10);
  const user = await prisma.user.create({
    data: {
      email: input.email,
      name: input.name,
      passwordHash,
    },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
    },
  });
  return user;
};
