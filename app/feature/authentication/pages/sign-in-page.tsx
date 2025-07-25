import { RiGithubLine } from "@remixicon/react";
import { GalleryVerticalEnd } from "lucide-react";
import { Link } from "react-router";

import { LoginForm } from "../components/login-form";

import { Button } from "~/components/ui/button";
import { signIn } from "~/lib/auth.client";

export function SignInPage() {
  async function handleSocialSigInWithGithub() {
    await signIn.social({
      provider: "github",
    });
  }

  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm">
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
            <LoginForm />
          </div>

          <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
            <span className="uppercase bg-background text-muted-foreground relative z-10 px-2">Or</span>
          </div>

          <Button variant="outline" onClick={handleSocialSigInWithGithub}>
            <RiGithubLine className="me-1 text-[#333333] dark:text-white/60" size={16} aria-hidden="true" />
            Login with GitHub
          </Button>

          <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
            By clicking continue, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
          </div>
        </div>
      </div>
    </div>
  );
}
