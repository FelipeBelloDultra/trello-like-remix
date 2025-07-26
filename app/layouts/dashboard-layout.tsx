import { Outlet, redirect } from "react-router";

import { auth } from "~/lib/auth.server";

import type { Route } from "./+types/dashboard-layout";

export const shouldRevalidate = () => false;

export async function loader({ request }: Route.LoaderArgs) {
  const userSession = await auth.api.getSession({
    headers: request.headers,
  });

  if (!userSession) {
    return redirect("/");
  }

  return {
    user: userSession.user,
  };
}

export default function DashboardLayout({ loaderData }: Route.ComponentProps) {
  return (
    <div>
      {JSON.stringify(loaderData, null, 2)}

      <p> AuthenticatedLayout</p>

      <Outlet />
    </div>
  );
}
