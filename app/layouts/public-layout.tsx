import { Outlet, redirect } from "react-router";

import { auth } from "~/lib/auth.server";

import type { Route } from "./+types/public-layout";

export const shouldRevalidate = () => false;

export async function loader({ request }: Route.LoaderArgs) {
  const userSession = await auth.api.getSession({
    headers: request.headers,
  });

  if (userSession) {
    return redirect("/dash");
  }

  return;
}

export default function PublicLayout() {
  return <Outlet />;
}
