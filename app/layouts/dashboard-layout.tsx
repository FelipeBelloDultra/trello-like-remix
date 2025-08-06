import { AnimatePresence, motion } from "motion/react";
import { Suspense, useEffect, useState } from "react";
import { Outlet, useLocation, useNavigation } from "react-router";

import { DashSidebarRoot } from "~/components/dash-sidebar/dash-sidebar-root";
import { Separator } from "~/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "~/components/ui/sidebar";

export default function DashboardLayout() {
  const [isAnimating, setIsAnimating] = useState(false);
  const navigation = useNavigation();
  const location = useLocation();

  const isNavigating = navigation.state !== "idle";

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
    <div className="[--header-height:calc(--spacing(14))]">
      <SidebarProvider className="flex flex-col">
        <header className="bg-background sticky top-0 z-50 flex w-full items-center border-b">
          <div className="flex h-(--header-height) w-full items-center gap-2 px-4">
            <SidebarTrigger className="h-8 w-8 -ml-2" />

            <Separator orientation="vertical" className="mr-2 h-4" />
          </div>
        </header>

        <div className="flex flex-1">
          <Suspense fallback={<div>loading...</div>}>
            <DashSidebarRoot />
          </Suspense>

          <SidebarInset>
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

            <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
              <AnimatePresence mode="wait">
                {!isAnimating && (
                  <motion.div
                    key={location.pathname}
                    initial={{ opacity: 0, x: 5, y: 5 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="min-h-[100vh] flex-1 rounded-xl md:min-h-min relative"
                  >
                    <Outlet />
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
