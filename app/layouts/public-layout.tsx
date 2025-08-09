import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Outlet, redirect, useLocation, useNavigation } from "react-router";

import { auth } from "~/lib/auth.server";

import type { Route } from "./+types/public-layout";

export const shouldRevalidate = () => false;

export async function loader({ request }: Route.LoaderArgs) {
  const userSession = await auth.api.getSession({
    headers: request.headers,
  });

  if (userSession) {
    return redirect("/dashboard");
  }

  return;
}

export default function PublicLayout() {
  const [isAnimating, setIsAnimating] = useState(false);
  const navigation = useNavigation();
  const location = useLocation();

  const isNavigating = navigation.state !== "idle";

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (isNavigating) {
      timeout = setTimeout(() => setIsAnimating(true), 300);
    } else {
      setIsAnimating(false);
    }

    return () => clearTimeout(timeout);
  }, [isNavigating]);

  return (
    <main className="bg-background flex min-h-svh flex-col items-center justify-center">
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

      <AnimatePresence mode="wait">
        {!isAnimating && (
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, x: 0, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="h-full w-full flex flex-col items-center justify-center gap-6 p-6 md:p-10"
          >
            <Outlet />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
