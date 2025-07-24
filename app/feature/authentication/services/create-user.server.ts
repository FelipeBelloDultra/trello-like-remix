import { UserEmailAlreadyUsed } from "../exceptions/user-email-already-used";

import { left, right } from "~/core/either";
import { UnknownError } from "~/exceptions/unknown-error";
import { prisma } from "~/lib/prisma.server";

import type { RegisterSchema } from "../schemas/sign-up/types";
import type { Either } from "~/core/either";

type OnError = UserEmailAlreadyUsed | UnknownError;
type OnSuccess = boolean;
type Result = Either<OnError, OnSuccess>;

export async function createUser(data: RegisterSchema): Promise<Result> {
  try {
    const userEmail = await prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });
    if (userEmail) {
      return left(new UserEmailAlreadyUsed());
    }

    await prisma.user.create({
      data: {
        email: data.email,
        name: data.name,
        passwordHash: data.password,
      },
    });

    return right(true);
  } catch (_error) {
    return left(new UnknownError());
  }
}
