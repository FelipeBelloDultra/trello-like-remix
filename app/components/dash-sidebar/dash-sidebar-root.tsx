import { useShallow } from "zustand/react/shallow";

import { NavMain } from "./nav-main";
import { NavUser } from "./nav-user";
import { Separator } from "../ui/separator";
import { Sidebar, SidebarContent, SidebarFooter, SidebarRail } from "../ui/sidebar";

import { useStore } from "~/lib/store";
import { sidebarMenu } from "~/utils/menus";

import type { ComponentProps } from "react";

export function DashSidebarRoot({ ...props }: ComponentProps<typeof Sidebar>) {
  const { user } = useStore(
    useShallow((state) => ({
      user: state.authentication.authenticatedUser,
    })),
  );

  return (
    <Sidebar collapsible="icon" {...props}>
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
