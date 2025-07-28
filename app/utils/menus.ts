import { Home, Settings, User } from "lucide-react";

import { generateKey } from "./strings";

import type { LucideIcon } from "lucide-react";

export interface SidebarMenuGroup {
  label: string;
  key: string;
  menus: SidebarMenuItem[];
}

export interface SidebarMenuItemBase {
  title: string;
  icon: LucideIcon;
  key: string;
}

export interface SidebarMenuLinkItem extends SidebarMenuItemBase {
  type: "link";
  path: string;
}

export interface SidebarMenuParentItem extends SidebarMenuItemBase {
  type: "parent";
  submenus: SidebarSubmenuItem[];
}

export type SidebarMenuItem = SidebarMenuLinkItem | SidebarMenuParentItem;

export interface SidebarSubmenuItem {
  title: string;
  path: string;
  key: string;
}

export const sidebarMenu: SidebarMenuGroup[] = [
  {
    label: "Main",
    key: generateKey("main"),
    menus: [
      {
        type: "link",
        title: "Dashboard",
        path: "/dashboard",
        icon: Home,
        key: generateKey("main-dashboard"),
      },
      {
        type: "parent",
        title: "Users",
        key: generateKey("main-users"),
        icon: User,
        submenus: [
          {
            title: "Admins",
            path: "/users/admins",
            key: generateKey("main-users-admins"),
          },
          {
            title: "Customers",
            path: "/users/customers",
            key: generateKey("main-users-customers"),
          },
        ],
      },
    ],
  },
  {
    label: "Settings",
    key: generateKey("settings"),
    menus: [
      {
        type: "link",
        title: "Preferences",
        path: "/settings",
        icon: Settings,
        key: generateKey("settings-preferences"),
      },
    ],
  },
];
