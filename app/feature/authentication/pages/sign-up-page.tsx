import { RegisterForm } from "../components/register-form";

export function SignUpPage() {
  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
