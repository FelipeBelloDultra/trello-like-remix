import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigation } from "react-router";

import { DashSidebarRoot } from "~/components/dash-sidebar/dash-sidebar-root";
import { LayoutHeader } from "~/components/layout-header";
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
