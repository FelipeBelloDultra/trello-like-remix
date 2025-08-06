import { useSuspenseQuery } from "@tanstack/react-query";
import { useShallow } from "zustand/react/shallow";

import { NavMain } from "./nav-main";
import { NavUser } from "./nav-user";
import { BoardSelector } from "../../feature/boards/components/board-selector";
import { Separator } from "../ui/separator";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail } from "../ui/sidebar";

import { useStore } from "~/lib/store";
import { useTRPC } from "~/lib/trpc/react";
import { sidebarMenu } from "~/utils/menus";

import type { ComponentProps } from "react";

export function DashSidebarRoot({ ...props }: ComponentProps<typeof Sidebar>) {
  const trpc = useTRPC();
  const { data } = useSuspenseQuery(trpc.boards.listAllByUserId.queryOptions());
  const { user } = useStore(
    useShallow((state) => ({
      user: state.authentication.authenticatedUser,
    })),
  );

  return (
    <Sidebar collapsible="icon" className="top-(--header-height) h-[calc(100svh-var(--header-height))]!" {...props}>
      <SidebarHeader className="p-0">
        <BoardSelector boardData={data} />
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={sidebarMenu} />
      </SidebarContent>

      <Separator />

      <SidebarFooter>
        <NavUser
          user={{
            avatar: user.image,
            name: user.name,
            email: user.email,
          }}
        />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
