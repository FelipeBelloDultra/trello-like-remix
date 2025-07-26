import { RiGithubLine } from "@remixicon/react";

import { Button } from "~/components/ui/button";
import { signIn } from "~/lib/auth.client";

export function GithubSignInButton() {
  async function handleSocialSigInWithGithub() {
    await signIn.social({
      provider: "github",
    });
  }
  return (
    <Button variant="outline" onClick={handleSocialSigInWithGithub}>
      <RiGithubLine className="me-1 text-[#333333] dark:text-white/60" size={16} aria-hidden="true" />
      Login with GitHub
    </Button>
  );
}
