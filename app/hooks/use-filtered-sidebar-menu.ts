import { useMemo } from "react";

import { sidebarMenu } from "~/utils/menus";

import type { AppAbility } from "~/lib/permissions/casl-ability";
import type { AbilityRequirement, SidebarMenuGroup, SidebarMenuItem, SidebarSubmenuItem } from "~/utils/menus";

function canAccess(ability: AppAbility, requirements?: AbilityRequirement[]) {
  if (!requirements || requirements.length === 0) return true;

  return requirements.some(({ subject, actions }) => actions.some((action) => ability.can(action, subject)));
}

function filterSubmenus(ability: AppAbility, submenus: SidebarSubmenuItem[]) {
  return submenus.filter((submenu) => canAccess(ability, submenu.abilities));
}

function filterMenus(ability: AppAbility, menus: SidebarMenuItem[]) {
  const filtered: SidebarMenuItem[] = [];

  for (const menu of menus) {
    if (menu.type === "link") {
      if (canAccess(ability, menu.abilities)) filtered.push(menu);
    } else if (menu.type === "parent") {
      if (!canAccess(ability, menu.abilities)) continue;

      const filteredSubmenus = filterSubmenus(ability, menu.submenus);

      if (filteredSubmenus.length > 0) {
        filtered.push({ ...menu, submenus: filteredSubmenus });
      }
    }
  }

  return filtered;
}

function filterGroups(ability: AppAbility, groups: SidebarMenuGroup[]) {
  const filteredGroups: SidebarMenuGroup[] = [];

  for (const group of groups) {
    const filteredMenus = filterMenus(ability, group.menus);

    if (filteredMenus.length > 0) {
      filteredGroups.push({ ...group, menus: filteredMenus });
    }
  }

  return filteredGroups;
}

export function useFilteredSidebarMenu(ability: AppAbility) {
  return useMemo(() => filterGroups(ability, sidebarMenu), [ability]);
}
