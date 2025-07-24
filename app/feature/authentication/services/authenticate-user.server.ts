import { UserNotFoundError } from "../exceptions/user-not-found-error";

import { left, right } from "~/core/either";
import { prisma } from "~/lib/prisma.server";

import type { LoginSchema } from "../schemas/sign-in/types";
import type { Either } from "~/core/either";

type Result = Either<UserNotFoundError, boolean>;

export async function authenticateUser(data: LoginSchema): Promise<Result> {
  const userEmail = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });
  if (!userEmail) return left(new UserNotFoundError());

  return right(true);
}
