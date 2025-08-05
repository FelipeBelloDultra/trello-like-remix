import { useEffect, useState } from "react";
import { useLocation } from "react-router";

import { NavLinkItem } from "./nav-link-item";
import { NavParentItem } from "./nav-parent-item";
import { SidebarGroup, SidebarGroupLabel, SidebarMenu } from "../ui/sidebar";

import type { SidebarMenuGroup } from "~/utils/menus";

export function NavMain({ items }: { items: SidebarMenuGroup[] }) {
  const location = useLocation();
  const [activeMenuItem, setActiveMenuItem] = useState<string | null>(null);

  useEffect(() => {
    const isInsideAnyCollapsible = items.some((group) =>
      group.menus.some(
        (menu) => menu.type === "parent" && menu.submenus.some((sub) => location.pathname.startsWith(sub.path)),
      ),
    );

    if (!isInsideAnyCollapsible) {
      setActiveMenuItem(null);
    }
  }, [location.pathname, items]);

  return items.map((item) => (
    <SidebarGroup key={item.key}>
      <SidebarGroupLabel>{item.label}</SidebarGroupLabel>
      <SidebarMenu>
        {item.menus.map((menu) => {
          if (menu.type === "link") return <NavLinkItem key={menu.key} menu={menu} />;

          return (
            <NavParentItem
              pathname={location.pathname}
              key={menu.key}
              menu={menu}
              onChangeOpenedKey={setActiveMenuItem}
              openedKey={activeMenuItem}
            />
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  ));
}
