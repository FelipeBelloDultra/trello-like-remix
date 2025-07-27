import { useEffect } from "react";
import { Outlet, redirect } from "react-router";
import { useShallow } from "zustand/react/shallow";

import { auth } from "~/lib/auth.server";
import { useStore } from "~/lib/store";

import type { Route } from "./+types/dashboard-layout";

export const shouldRevalidate = () => false;

export async function loader({ request }: Route.LoaderArgs) {
  const userSession = await auth.api.getSession({
    headers: request.headers,
  });

  if (!userSession || !userSession.user || !userSession.session) {
    return redirect("/");
  }

  return {
    user: userSession.user,
  };
}

export default function DashboardLayout({ loaderData }: Route.ComponentProps) {
  const { setIsAuthenticated, setAuthenticatedUser } = useStore(
    useShallow((state) => ({
      setIsAuthenticated: state.authentication.setIsAuthenticated,
      setAuthenticatedUser: state.authentication.setAuthenticatedUser,
    })),
  );

  useEffect(() => {
    setIsAuthenticated(true);
    setAuthenticatedUser({
      id: loaderData.user.id,
      name: loaderData.user.name,
      email: loaderData.user.email,
      image: loaderData.user.image || undefined,
      createdAt: loaderData.user.createdAt,
      updatedAt: loaderData.user.updatedAt,
    });
  }, []);

  return (
    <div>
      {JSON.stringify(loaderData, null, 2)}

      <p> AuthenticatedLayout</p>

      <Outlet />
    </div>
  );
}
