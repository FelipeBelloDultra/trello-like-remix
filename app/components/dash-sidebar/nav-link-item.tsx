import { NavLink } from "react-router";

import { DropdownMenuItem } from "../ui/dropdown-menu";
import { SidebarMenuButton } from "../ui/sidebar";

import { cn } from "~/utils/tailwind";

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
      <NavLink to={menu.path} end>
        {({ isActive }) => (
          <>
            {menu.icon && <menu.icon />}

            <span className={cn(isActive && "underline text-sidebar-accent-foreground/75")}>{menu.title}</span>
          </>
        )}
      </NavLink>
    </Element>
  );
}
