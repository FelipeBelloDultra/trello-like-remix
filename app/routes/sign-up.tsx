import { parseWithZod } from "@conform-to/zod/v4";
import { data, redirect } from "react-router";

import { SignUpPage } from "~/feature/authentication/pages/sign-up-page";
import { registerSchema } from "~/feature/authentication/schemas/sign-up";
import { createUser } from "~/feature/authentication/services/create-user.server";

import type { Route } from "./+types/sign-up";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const submission = parseWithZod(formData, { schema: registerSchema });
  const isSubmissionFail = submission.status !== "success";

  if (isSubmissionFail) {
    return submission.reply();
  }

  const { email, name, password } = submission.value;
  const result = await createUser({
    email,
    name,
    password,
  });

  if (result.isLeft()) {
    return data({ message: result.value.message }, { status: 400 });
  }

  const encodedEmail = encodeURI(email);
  return redirect(`/?email=${encodedEmail}`);
}

export function meta() {
  return [
    {
      title: "SingUp - Create account to finish",
    },
  ];
}

export default SignUpPage;
