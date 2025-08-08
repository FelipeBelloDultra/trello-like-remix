import { BadgeCheck, Bell, Home, LayoutDashboard, Plus, User } from "lucide-react";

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
    label: "My organization",
    key: generateKey("my-organization"),
    menus: [
      {
        type: "link",
        title: "Create new organization",
        path: "/create-organization",
        icon: Plus,
        key: generateKey("my-organizations-new-organization"),
      },
    ],
  },
  {
    label: "General",
    key: generateKey("general"),
    menus: [
      {
        type: "link",
        title: "Overview",
        path: "/dashboard",
        icon: LayoutDashboard,
        key: generateKey("general-overview"),
      },
    ],
  },
  {
    label: "Board",
    key: generateKey("board"),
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
        title: "Account",
        path: "/account",
        icon: BadgeCheck,
        key: generateKey("settings-account"),
      },
      {
        type: "link",
        title: "Notifications",
        path: "/notifications",
        icon: Bell,
        key: generateKey("settings-settings"),
      },
    ],
  },
];
