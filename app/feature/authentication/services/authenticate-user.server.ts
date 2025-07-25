import type { InvalidEmailAndPasswordCombination } from "../exceptions/invalid-email-and-password-combination";
import type { LoginSchema } from "../schemas/sign-in/types";
import type { Either } from "~/core/either";

type OnError = InvalidEmailAndPasswordCombination;
type OnSuccess = {
  accessToken: string;
};
type Result = Either<OnError, OnSuccess>;

export async function authenticateUser(data: LoginSchema): Promise<Result> {
  console.log(data);

  throw new Error("method not implemented yet");
  // const userFromEmail = await prisma.user.findUnique({
  //   where: {
  //     email: data.email,
  //   },
  // });
  // const passwordHash = userFromEmail?.passwordHash ?? "_";
  // const passwordMatches = await compare(data.password, passwordHash);
  //
  // if (!userFromEmail || !passwordMatches) return left(new InvalidEmailAndPasswordCombination());
  //
  // return right({
  //   accessToken: "",
  // });
}
