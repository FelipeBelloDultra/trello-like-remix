import { parseWithZod } from "@conform-to/zod/v4";
import { redirect } from "react-router";

import { UserEmailAlreadyUsed } from "~/feature/authentication/exceptions/user-email-already-used";
import { SignUpPage } from "~/feature/authentication/pages/sign-up-page";
import { registerSchema } from "~/feature/authentication/schemas/sign-up";
import { createUser } from "~/feature/authentication/services/create-user.server";

import type { Route } from "./+types/sign-up";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const submission = parseWithZod(formData, { schema: registerSchema });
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

  const { email, name, password } = submission.value;
  const result = await createUser({
    email,
    name,
    password,
  });

  if (!result.isLeft()) {
    const encodedEmail = encodeURI(email);
    return redirect(`/?email=${encodedEmail}`);
  }

  switch (result.value.constructor) {
    case UserEmailAlreadyUsed:
      return Response.json(
        {
          message: result.value.message,
          success: false,
          status: 409,
        },
        { status: 409 },
      );

    default:
      return Response.json(
        {
          message: "an unexpected error occurred.",
          success: false,
          status: 500,
        },
        {
          status: 500,
        },
      );
  }
}

export function meta() {
  return [
    {
      title: "SingUp - Create account to finish",
    },
  ];
}

export default SignUpPage;
