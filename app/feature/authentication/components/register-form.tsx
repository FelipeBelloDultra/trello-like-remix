import { getFormProps, getInputProps, useForm } from "@conform-to/react";
import { parseWithZod } from "@conform-to/zod/v4";
import { EyeIcon, EyeOffIcon, GalleryVerticalEnd, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useFetcher } from "react-router";
import { toast } from "sonner";

import { registerSchema } from "../schemas/sign-up";

import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";

import type { RegisterSchema } from "../schemas/sign-up/types";
import type { ApiResponse } from "~/utils/http.server";

export function RegisterForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false);
  const fetcher = useFetcher<ApiResponse<RegisterSchema>>();
  const [form, fields] = useForm({
    onValidate: ({ formData }) => parseWithZod(formData, { schema: registerSchema }),
    lastResult: fetcher.data?.success === false ? fetcher.data.submission : undefined,
    shouldValidate: "onSubmit",
    shouldRevalidate: "onInput",
    defaultValue: {
      name: "",
      email: "",
      password: "",
    },
  });

  const isSubmitting = fetcher.state !== "idle";
  const isFormValid = form.valid;
  const shouldDisableButton = isSubmitting || !isFormValid;

  useEffect(() => {
    const fetcherData = fetcher?.data;
    if (!fetcherData) return;

    const toastMessage = fetcherData.message;
    if (fetcherData.success) return;

    toast.error("Oops! Something went wrong", {
      description: toastMessage,
    });
  }, [fetcher.data]);

  const handleToggleInputPasswordVisibility = () => setIsPasswordVisible((prev) => !prev);

  return (
    <fetcher.Form method="POST" {...getFormProps(form)}>
      <input type="hidden" name="intent" value="register" />

      <div className="flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2">
          <div className="flex flex-col items-center gap-2 font-medium">
            <div className="flex size-8 items-center justify-center rounded-md">
              <GalleryVerticalEnd className="size-6" />
            </div>

            <span className="sr-only">Trello Clone</span>
          </div>

          <h1 className="text-xl font-bold">Create account to Trello Clone</h1>

          <div className="text-center text-sm">
            Do you already have an account?{" "}
            <Button variant="link" asChild size="sm" className="px-1">
              <Link className="underline underline-offset-4" to="/">
                Sign In
              </Link>
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="grid gap-3">
            <Label htmlFor={fields.name.id}>Name</Label>
            <Input
              autoFocus
              placeholder="John Doe"
              {...getInputProps(fields.name, {
                type: "text",
              })}
            />
            {fields.name.errors ? (
              <p className="text-destructive text-xs" role="alert" aria-live="polite">
                {fields.name.errors[0]}
              </p>
            ) : null}
          </div>

          <div className="grid gap-3">
            <Label htmlFor={fields.email.id}>Email</Label>
            <Input
              placeholder="email@example.com"
              {...getInputProps(fields.email, {
                type: "email",
              })}
            />
            {fields.email.errors ? (
              <p className="text-destructive text-xs" role="alert" aria-live="polite">
                {fields.email.errors[0]}
              </p>
            ) : null}
          </div>

          <div className="grid gap-3">
            <Label htmlFor={fields.password.id}>Password</Label>
            <div className="relative">
              <Input
                placeholder="Password"
                className="pe-9"
                {...getInputProps(fields.password, {
                  type: isPasswordVisible ? "text" : "password",
                })}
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
            {fields.password.errors ? (
              <p className="text-destructive text-xs" role="alert" aria-live="polite">
                {fields.password.errors[0]}
              </p>
            ) : null}
          </div>

          <Button type="submit" className="w-full" disabled={shouldDisableButton}>
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="animate-spin" size={16} />
                Creating your account...
              </span>
            ) : (
              "Create account"
            )}
          </Button>
        </div>
      </div>
    </fetcher.Form>
  );
}
