import { AudioWaveform, Command, GalleryVerticalEnd } from "lucide-react";
import * as React from "react";
import { useShallow } from "zustand/react/shallow";

import { BoardSwitcher } from "./board-switcher";
import { NavMain } from "./nav-main";
import { NavUser } from "./nav-user";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail } from "../ui/sidebar";

import { useStore } from "~/lib/store";
import { sidebarMenu } from "~/utils/menus";

const data = {
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
};

export function DashSidebarRoot({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useStore(
    useShallow((state) => ({
      user: state.authentication.authenticatedUser,
    })),
  );

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <BoardSwitcher teams={data.teams} />
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={sidebarMenu} />
      </SidebarContent>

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
