import { NavLinkItem } from "./nav-link-item";
import { NavParentItem } from "./nav-parent-item";
import { SidebarGroup, SidebarGroupLabel, SidebarMenu } from "../ui/sidebar";

import type { SidebarMenuGroup } from "~/utils/menus";

export function NavMain({ items }: { items: SidebarMenuGroup[] }) {
  return items.map((item) => (
    <SidebarGroup key={item.key}>
      <SidebarGroupLabel>{item.label}</SidebarGroupLabel>
      <SidebarMenu>
        {item.menus.map((menu) => {
          if (menu.type === "link") return <NavLinkItem key={menu.key} menu={menu} />;

          return <NavParentItem key={menu.key} menu={menu} />;
        })}
      </SidebarMenu>
    </SidebarGroup>
  ));
}
