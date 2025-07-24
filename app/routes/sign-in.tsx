import { parseWithZod } from "@conform-to/zod/v4";
import { data } from "react-router";

import { SignInPage } from "~/feature/authentication/pages/sign-in-page";
import { loginSchema } from "~/feature/authentication/schemas/sign-in";
import { authenticateUser } from "~/feature/authentication/services/authenticate-user.server";

import type { Route } from "./+types/sign-in";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const submission = parseWithZod(formData, { schema: loginSchema });
  const isSubmissionFail = submission.status !== "success";

  if (isSubmissionFail) {
    return submission.reply();
  }

  const result = await authenticateUser(submission.value);
  if (result.isLeft()) {
    return data({ message: result.value.message }, { status: 401 });
  }

  return {
    ok: true,
  };
}

export function meta() {
  return [
    {
      title: "SingIn - Welcome back to Trello Clone",
    },
  ];
}

export default SignInPage;
