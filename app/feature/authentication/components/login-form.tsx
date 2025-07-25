import { zodResolver } from "@hookform/resolvers/zod";
import { EyeIcon, EyeOffIcon, GalleryVerticalEnd, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useSearchParams } from "react-router";
import { toast } from "sonner";
import { z } from "zod";

import { loginSchema } from "../schemas/sign-in";

import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { signIn } from "~/lib/auth.client";

import type { LoginSchema } from "../schemas/sign-in/types";

function validateEmailFromSearchParam(email: string | null): string {
  if (!email) return "";

  const result = z.email().safeParse(email);
  return result.success ? result.data : "";
}

export function LoginForm() {
  const navigate = useNavigate();
  const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false);
  const [searchParams] = useSearchParams();
  const email = validateEmailFromSearchParam(searchParams.get("email"));
  const shouldFocusEmail = Boolean(!email);
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors, isValid },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email,
      password: "",
    },
  });

  const isFormValid = isValid;
  const shouldDisableButton = isSubmitting || !isFormValid;
  const handleToggleInputPasswordVisibility = () => setIsPasswordVisible((prev) => !prev);

  async function onSubmitForm(data: LoginSchema) {
    const { email, password } = data;
    await new Promise<void>((resolve, reject) => {
      signIn.email(
        { email, password },
        {
          onSuccess: async () => {
            navigate("/dash", {
              replace: true,
            });
            resolve();
          },
          onError: (ctx) => {
            toast.error("Oops! Something went wrong.", {
              description: ctx.error.message,
            });
            reject(ctx.error);
          },
        },
      );
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmitForm)}>
      <input type="hidden" name="intent" value="login" />

      <div className="flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2">
          <div className="flex flex-col items-center gap-2 font-medium">
            <div className="flex size-8 items-center justify-center rounded-md">
              <GalleryVerticalEnd className="size-6" />
            </div>

            <span className="sr-only">Trello Clone</span>
          </div>

          <h1 className="text-xl font-bold">Welcome to Trello Clone</h1>

          <div className="text-center text-sm">
            Don&apos;t have an account?{" "}
            <Button variant="link" asChild size="sm" className="px-1">
              <Link className="underline underline-offset-4" to="/sign-up">
                Register
              </Link>
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="grid gap-3">
            <Label htmlFor="email">Email</Label>
            <Input
              autoFocus={shouldFocusEmail}
              aria-invalid={!!errors.email?.message}
              placeholder="email@example.com"
              type="email"
              id="email"
              {...register("email")}
            />
            {errors.email?.message ? (
              <p className="text-destructive text-xs" role="alert" aria-live="polite">
                {errors.email.message}
              </p>
            ) : null}
          </div>

          <div className="grid gap-3">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                placeholder="Password"
                autoFocus={!shouldFocusEmail}
                className="pe-9"
                aria-invalid={!!errors.password?.message}
                type={isPasswordVisible ? "text" : "password"}
                id="password"
                {...register("password")}
              />
              <button
                className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                type="button"
                onClick={handleToggleInputPasswordVisibility}
                aria-label={isPasswordVisible ? "Hide password" : "Show password"}
                aria-pressed={isPasswordVisible}
                aria-controls="password"
              >
                {isPasswordVisible ? (
                  <EyeOffIcon size={16} aria-hidden="true" />
                ) : (
                  <EyeIcon size={16} aria-hidden="true" />
                )}
              </button>
            </div>
            {errors.password?.message ? (
              <p className="text-destructive text-xs" role="alert" aria-live="polite">
                {errors.password.message}
              </p>
            ) : null}
          </div>

          <Button type="submit" className="w-full" disabled={shouldDisableButton}>
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="animate-spin" size={16} />
                Logging in...
              </span>
            ) : (
              "Login"
            )}
          </Button>
        </div>

        <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t"></div>
      </div>
    </form>
  );
}
