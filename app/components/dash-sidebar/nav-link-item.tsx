import { NavLink } from "react-router";

import { SidebarMenuButton } from "../ui/sidebar";

import type { LucideIcon } from "lucide-react";
import type { SidebarMenuLinkItem } from "~/utils/menus";

interface SidebarLinkItemProps {
  menu: Omit<SidebarMenuLinkItem, "icon" | "type"> & {
    icon?: LucideIcon;
  };
}

export function NavLinkItem({ menu }: SidebarLinkItemProps) {
  console.log(menu);
  return (
    <SidebarMenuButton asChild tooltip={menu.title}>
      <NavLink to={menu.path}>
        {menu.icon && <menu.icon />}

        <span>{menu.title}</span>
      </NavLink>
    </SidebarMenuButton>
  );
}
