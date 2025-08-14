import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { data, Outlet, redirect, useLoaderData, useLocation, useNavigation } from "react-router";
import { useShallow } from "zustand/react/shallow";

import { DashSidebarRoot } from "~/components/dash-sidebar/dash-sidebar-root";
import { LayoutHeader } from "~/components/layout-header";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "~/components/ui/sidebar";
import { organizationSlugCookie } from "~/lib/cookies.server";
import { defineAbilitiesFor } from "~/lib/permissions/casl-ability";
import { useStore } from "~/lib/store";
import { caller } from "~/lib/trpc/server";
import { findAbilitiesByPath } from "~/utils/menus";

import type { Route } from "./+types/dashboard-layout";

export const meta = () => [
  {
    title: "Trello Like",
  },
];

export async function loader(args: Route.LoaderArgs) {
  const cookie = args.request.headers.get("cookie");
  const slug = await organizationSlugCookie.parse(cookie);
  const currentPath = new URL(args.request.url).pathname;

  if (!slug || typeof slug !== "string") {
    const ability = defineAbilitiesFor([]);
    const requiredAbilities = findAbilitiesByPath(currentPath);

    if (requiredAbilities) {
      const allowed = requiredAbilities.some(({ subject, actions }) =>
        actions.some((action) => ability.can(action, subject)),
      );

      if (!allowed) {
        return redirect("/forbidden");
      }
    }

    return data({ role: null, slug: null });
  }

  try {
    const api = await caller(args);
    const { role } = await api.organizations.members.findRoleByOrganizationId();

    const ability = defineAbilitiesFor(role.permissions);
    const requiredAbilities = findAbilitiesByPath(currentPath);

    if (requiredAbilities) {
      const allowed = requiredAbilities.some(({ subject, actions }) =>
        actions.some((action) => ability.can(action, subject)),
      );

      if (!allowed) {
        return redirect("/forbidden");
      }
    }

    return data({
      role,
      slug,
    });
  } catch (_) {
    return data(
      {
        role: null,
        slug: null,
      },
      {
        headers: {
          "Set-Cookie": await organizationSlugCookie.serialize("", {
            maxAge: 0,
          }),
        },
      },
    );
  }
}

export default function DashboardLayout() {
  const [isAnimating, setIsAnimating] = useState(false);
  const navigation = useNavigation();
  const location = useLocation();
  const { role, slug } = useLoaderData<typeof loader>();
  const { setMembeRoles, memberRoles, setCurrentSlug, currentSlug } = useStore(
    useShallow((state) => ({
      setMembeRoles: state.organization.setMemberRoles,
      setCurrentSlug: state.organization.setCurrentSlug,
      currentSlug: state.organization.currentSlug,
      memberRoles: state.organization.memberRoles,
    })),
  );

  const isNavigating = navigation.state !== "idle";

  useEffect(() => {
    if (slug && slug !== currentSlug) {
      setCurrentSlug(slug);
    }
  }, [slug, setCurrentSlug, currentSlug]);

  useEffect(() => {
    if (role && role.id !== memberRoles.id) {
      setMembeRoles(role);
    }
  }, [role, setMembeRoles, memberRoles]);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (isNavigating) {
      timeout = setTimeout(() => setIsAnimating(true), 150);
    } else {
      setIsAnimating(false);
    }

    return () => clearTimeout(timeout);
  }, [isNavigating]);

  return (
    <div>
      <SidebarProvider className="flex flex-col">
        <div className="flex flex-1">
          <DashSidebarRoot />

          <SidebarInset>
            <LayoutHeader />

            {isAnimating && (
              <motion.div
                key="page-loading-bar"
                className="absolute top-0 left-0 h-[3px] bg-primary z-[9999]"
                initial={{ width: "0%", opacity: 1 }}
                animate={{ width: isNavigating ? "80%" : "100%" }}
                exit={{ opacity: 0 }}
                transition={{
                  width: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
                  opacity: { duration: 0.3, delay: 0.1 },
                }}
              />
            )}

            <div className="flex flex-1 flex-col gap-4 p-4 pt-0 relative">
              <SidebarTrigger className="h-8 w-8 top-2 absolute z-10" />

              <AnimatePresence mode="wait">
                {!isAnimating && (
                  <motion.div
                    key={location.pathname}
                    initial={{ opacity: 0, x: 5, y: 5 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="min-h-[100vh] flex-1 rounded-xl md:min-h-min relative"
                  >
                    <div className="mt-10 md:px-2 md:mt-12">
                      <Outlet />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </div>
  );
}
