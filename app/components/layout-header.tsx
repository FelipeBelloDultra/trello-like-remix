import { useQuery } from "@tanstack/react-query";
import { Command, Slash } from "lucide-react";

import { Skeleton } from "./ui/skeleton";

import { BoardSwitcherRoot } from "~/feature/boards/components/board-switcher/board-switcher-root";
import { useTRPC } from "~/lib/trpc/react";

export function LayoutHeader() {
  const trpc = useTRPC();
  const { data, isPending, error } = useQuery(trpc.boards.listAllByUserId.queryOptions());

  const shouldShowLoadingState = isPending || error;

  return (
    <header className="sticky top-0 z-50 flex w-full items-center border-b justify-between px-4 md:py-4 py-2">
      <div className="flex h-(--header-height) w-full items-center gap-2">
        <div className="bg-sidebar-primary text-sidebar-primary-foreground md:flex aspect-square size-8 items-center justify-center rounded-lg mr-2 hidden">
          <Command className="size-6" />
        </div>

        <Slash className="size-3 -rotate-[24deg]  text-muted-foreground hidden md:block" />

        {shouldShowLoadingState ? <Skeleton className="w-[115px] h-7" /> : <BoardSwitcherRoot boardData={data} />}
      </div>
    </header>
  );
}
