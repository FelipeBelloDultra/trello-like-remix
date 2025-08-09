import { redirect } from "react-router";

import { organizationSlugCookie } from "~/lib/cookies.server";
import { caller } from "~/lib/trpc/server";

import type { Route } from "./+types/select-organization";

export async function loader(args: Route.LoaderArgs) {
  const api = await caller(args);
  const organization = await api.organizations.findOneBySlugAndMemberId({
    organizationSlug: args.params.organizationSlug,
  });

  return redirect("/dashboard", {
    headers: {
      "Set-Cookie": await organizationSlugCookie.serialize(organization.slug),
    },
  });
}

// TODO::: Adding error boundary here
