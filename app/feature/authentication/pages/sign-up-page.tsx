import { RegisterForm } from "../components/register-form";

export function SignUpPage() {
  return (
    <div className="w-full max-w-sm">
      <div className="flex flex-col gap-6">
        <RegisterForm />
      </div>
    </div>
  );
}
