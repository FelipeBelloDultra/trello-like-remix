import { compare } from "bcryptjs";

import { generateJwt } from "./generate-jwt.server";
import { InvalidEmailAndPasswordCombination } from "../exceptions/invalid-email-and-password-combination";

import { left, right } from "~/core/either";
import { prisma } from "~/lib/prisma.server";

import type { LoginSchema } from "../schemas/sign-in/types";
import type { Either } from "~/core/either";

type OnError = InvalidEmailAndPasswordCombination;
type OnSuccess = {
  accessToken: string;
};
type Result = Either<OnError, OnSuccess>;

export async function authenticateUser(data: LoginSchema): Promise<Result> {
  const userFromEmail = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });
  const passwordHash = userFromEmail?.passwordHash ?? "_";
  const passwordMatches = await compare(data.password, passwordHash);

  if (!userFromEmail || !passwordMatches) return left(new InvalidEmailAndPasswordCombination());

  const token = generateJwt(userFromEmail.id);

  return right({
    accessToken: token,
  });
}
