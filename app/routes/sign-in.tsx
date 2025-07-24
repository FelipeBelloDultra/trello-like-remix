import { parseWithZod } from "@conform-to/zod/v4";

import { InvalidEmailAndPasswordCombination } from "~/feature/authentication/exceptions/invalid-email-and-password-combination";
import { SignInPage } from "~/feature/authentication/pages/sign-in-page";
import { loginSchema } from "~/feature/authentication/schemas/sign-in";
import { authenticateUser } from "~/feature/authentication/services/authenticate-user.server";
import { internalServerError, ok, unauthorized, unprocessableEntity } from "~/utils/http.server";

import type { Route } from "./+types/sign-in";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const submission = parseWithZod(formData, { schema: loginSchema });
  const isSubmissionFail = submission.status !== "success";

  if (isSubmissionFail) {
    return unprocessableEntity({
      message: "some fields are invalid, please check and try again",
      submission: submission.reply(),
    });
  }

  const result = await authenticateUser(submission.value);
  if (!result.isLeft()) {
    return ok({
      message: "you are now logged in.",
      data: {
        access_token: result.value.accessToken,
      },
    });
  }

  switch (result.value.constructor) {
    case InvalidEmailAndPasswordCombination:
      return unauthorized({
        message: result.value.message,
      });

    default:
      return internalServerError({
        message: "an unexpected error occurred.",
      });
  }
}

export function meta() {
  return [
    {
      title: "SingIn - Welcome back to Trello Clone",
    },
  ];
}

export default SignInPage;
