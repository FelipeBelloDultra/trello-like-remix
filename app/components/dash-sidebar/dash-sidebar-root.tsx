import { useShallow } from "zustand/react/shallow";

import { NavMain } from "./nav-main";
import { NavUser } from "./nav-user";
import { Separator } from "../ui/separator";
import { Sidebar, SidebarContent, SidebarFooter, SidebarRail } from "../ui/sidebar";

import { useFilteredSidebarMenu } from "~/hooks/use-filtered-sidebar-menu";
import { useStore } from "~/lib/store";

import type { ComponentProps } from "react";

export function DashSidebarRoot({ ...props }: ComponentProps<typeof Sidebar>) {
  const { user, ability } = useStore(
    useShallow((state) => ({
      user: state.authentication.authenticatedUser,
      ability: state.organization.ability,
    })),
  );
  const filteredMenu = useFilteredSidebarMenu(ability);

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarContent>
        <NavMain items={filteredMenu} />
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
