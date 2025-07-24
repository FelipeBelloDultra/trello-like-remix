import { parseWithZod } from "@conform-to/zod/v4";

import { SignUpPage } from "~/feature/authentication/pages/sign-up-page";
import { registerSchema } from "~/feature/authentication/schemas/sign-up";

import type { Route } from "./+types/sign-up";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const submission = parseWithZod(formData, { schema: registerSchema });
  const isSubmissionFail = submission.status !== "success";

  if (isSubmissionFail) {
    return submission.reply();
  }

  console.log(submission);

  return {
    ok: true,
  };
}

export function meta() {
  return [
    {
      title: "SingUp - Create account to finish",
    },
  ];
}

export default SignUpPage;
