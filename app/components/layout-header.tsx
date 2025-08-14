import { useQuery } from "@tanstack/react-query";
import { Command, Slash } from "lucide-react";
import { memo } from "react";
import { useShallow } from "zustand/react/shallow";

import { Skeleton } from "./ui/skeleton";

import { OrganizationSwitcherRoot } from "~/feature/organizations/components/organization-switcher/organization-switcher-root";
import { useStore } from "~/lib/store";
import { useTRPC } from "~/lib/trpc/react";

export const LayoutHeader = memo(function LayoutHeader() {
  const trpc = useTRPC();
  const { data, isPending, error } = useQuery(trpc.organizations.fetchAllByUserId.queryOptions());
  const { currentSlug } = useStore(
    useShallow((state) => ({
      currentSlug: state.organization.currentSlug,
    })),
  );

  const shouldShowLoadingState = isPending || error;

  return (
    <header className="bg-background sticky top-0 z-50 flex w-full items-center border-b justify-between px-4 md:py-4 py-2">
      <div className="flex h-(--header-height) w-full items-center gap-2">
        <div className="bg-sidebar-primary text-sidebar-primary-foreground md:flex aspect-square size-8 items-center justify-center rounded-lg mr-2 hidden">
          <Command className="size-6" />
        </div>

        <Slash className="size-3 -rotate-[24deg]  text-muted-foreground hidden md:block" />

        {shouldShowLoadingState ? (
          <Skeleton className="w-[115px] h-7" />
        ) : (
          <OrganizationSwitcherRoot currentSlug={currentSlug} organizationData={data} />
        )}
      </div>
    </header>
  );
});
