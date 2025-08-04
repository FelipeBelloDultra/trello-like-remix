import { NavLink } from "react-router";

import { DropdownMenuItem } from "../ui/dropdown-menu";
import { SidebarMenuButton } from "../ui/sidebar";

import type { LucideIcon } from "lucide-react";
import type { SidebarMenuLinkItem } from "~/utils/menus";

interface SidebarLinkItemProps {
  isDropdown?: boolean;
  menu: Omit<SidebarMenuLinkItem, "icon" | "type"> & {
    icon?: LucideIcon;
  };
}

export function NavLinkItem({ menu, isDropdown = false }: SidebarLinkItemProps) {
  const Element = isDropdown ? DropdownMenuItem : SidebarMenuButton;
  const elementAttrs = {
    ...(!isDropdown && {
      tooltip: menu.title,
    }),
  };

  return (
    <Element asChild {...elementAttrs}>
      <NavLink to={menu.path}>
        {menu.icon && <menu.icon />}

        <span>{menu.title}</span>
      </NavLink>
    </Element>
  );
}
