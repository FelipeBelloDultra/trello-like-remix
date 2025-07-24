import { hash } from "bcryptjs";

import { UserEmailAlreadyUsed } from "../exceptions/user-email-already-used";

import { left, right } from "~/core/either";
import { prisma } from "~/lib/prisma.server";

import type { RegisterSchema } from "../schemas/sign-up/types";
import type { User } from "@prisma/client";
import type { Either } from "~/core/either";

type OnError = UserEmailAlreadyUsed;
type OnSuccess = Omit<User, "passwordHash">;
type Result = Either<OnError, OnSuccess>;

const HASH_PASSWORD_SALT = 8;

export async function createUser(data: RegisterSchema): Promise<Result> {
  const userEmail = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });
  if (userEmail) {
    return left(new UserEmailAlreadyUsed());
  }

  const user = await prisma.user.create({
    data: {
      email: data.email,
      name: data.name,
      passwordHash: await hash(data.password, HASH_PASSWORD_SALT),
    },
  });

  return right({
    id: user.id,
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  });
}
