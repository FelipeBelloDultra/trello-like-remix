import { parseWithZod } from "@conform-to/zod/v4";

import { InvalidEmailAndPasswordCombination } from "~/feature/authentication/exceptions/invalid-email-and-password-combination";
import { SignInPage } from "~/feature/authentication/pages/sign-in-page";
import { loginSchema } from "~/feature/authentication/schemas/sign-in";
import { authenticateUser } from "~/feature/authentication/services/authenticate-user.server";

import type { Route } from "./+types/sign-in";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const submission = parseWithZod(formData, { schema: loginSchema });
  const isSubmissionFail = submission.status !== "success";

  if (isSubmissionFail) {
    return Response.json(
      {
        message: "some fields are invalid, please check and try again",
        submission: submission.reply(),
        success: false,
        status: 422,
      },
      { status: 422 },
    );
  }

  const result = await authenticateUser(submission.value);
  if (!result.isLeft()) {
    return Response.json({
      data: {
        access_token: result.value.accessToken,
      },
      success: true,
      status: 200,
    });
  }

  switch (result.value.constructor) {
    case InvalidEmailAndPasswordCombination:
      return Response.json(
        {
          message: result.value.message,
          success: false,
          status: 401,
        },
        { status: 401 },
      );

    default:
      return Response.json(
        {
          message: "an unexpected error occurred.",
          success: false,
          status: 500,
        },
        { status: 500 },
      );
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
