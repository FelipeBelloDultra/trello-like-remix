import { BadgeCheck, Bell, LayoutDashboard, Plus, Send, Shield, UsersRound } from "lucide-react";

import { generateKey } from "./strings";

import type { LucideIcon } from "lucide-react";
import type { Actions } from "~/lib/permissions/actions/actions";
import type { Subjects } from "~/lib/permissions/subjects/subjects";

export interface AbilityRequirement {
  subject: Subjects;
  actions: Actions[];
}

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
  abilities?: AbilityRequirement[];
}

export interface SidebarMenuParentItem extends SidebarMenuItemBase {
  type: "parent";
  submenus: SidebarSubmenuItem[];
  abilities?: AbilityRequirement[];
}

export type SidebarMenuItem = SidebarMenuLinkItem | SidebarMenuParentItem;

export interface SidebarSubmenuItem {
  title: string;
  path: string;
  key: string;
  abilities?: AbilityRequirement[];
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
    label: "Members",
    key: generateKey("members"),
    menus: [
      {
        icon: UsersRound,
        key: generateKey("members-user"),
        path: "/members",
        title: "List members",
        type: "link",
        abilities: [{ subject: "Member", actions: ["view", "edit", "delete"] }],
      },
      {
        icon: Send,
        key: generateKey("members-invite"),
        path: "/members/invite",
        title: "Invite member",
        type: "link",
        abilities: [{ subject: "Member", actions: ["view", "create"] }],
      },
    ],
  },
  {
    label: "Permissions",
    key: generateKey("permissions"),
    menus: [
      {
        icon: Shield,
        key: generateKey("permissions-manage"),
        path: "/permissions",
        title: "Manage permissions",
        type: "link",
        abilities: [{ subject: "Permission", actions: ["create", "view"] }],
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

export function findAbilitiesByPath(path: string): AbilityRequirement[] | null {
  for (const group of sidebarMenu) {
    for (const menu of group.menus) {
      if (menu.type === "link" && menu.path === path) {
        return menu.abilities ?? null;
      }

      if (menu.type === "parent") {
        const found = menu.submenus.find((sub) => sub.path === path);

        if (found) {
          return found.abilities ?? menu.abilities ?? null;
        }
      }
    }
  }

  return null;
}
