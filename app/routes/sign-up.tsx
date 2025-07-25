import { SignUpPage } from "~/feature/authentication/pages/sign-up-page";

// export async function action({ request }: Route.ActionArgs) {
//   const formData = await request.formData();
//   const submission = parseWithZod(formData, { schema: registerSchema });
//   const isSubmissionFail = submission.status !== "success";
//
//   if (isSubmissionFail) {
//     return unprocessableEntity({
//       message: "some fields are invalid, please check and try again",
//       submission: submission.reply(),
//     });
//   }
//
//   const { email, name, password } = submission.value;
//   const result = await createUser({
//     email,
//     name,
//     password,
//   });
//
//   if (!result.isLeft()) {
//     const encodedEmail = encodeURI(email);
//     return redirect(`/?email=${encodedEmail}`);
//   }
//
//   switch (result.value.constructor) {
//     case UserEmailAlreadyUsed:
//       return conflict({
//         message: result.value.message,
//       });
//
//     default:
//       return internalServerError({
//         message: "an unexpected error occurred.",
//       });
//   }
// }
//
// export function meta() {
//   return [
//     {
//       title: "SingUp - Create account to finish",
//     },
//   ];
// }

export default SignUpPage;
