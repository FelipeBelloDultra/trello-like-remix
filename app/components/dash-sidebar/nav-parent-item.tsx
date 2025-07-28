import { ChevronRight } from "lucide-react";

import { NavLinkItem } from "./nav-link-item";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";
import { SidebarMenuButton, SidebarMenuItem, SidebarMenuSub } from "../ui/sidebar";

import type { SidebarMenuParentItem } from "~/utils/menus";

interface SidebarParaentItemProps {
  menu: SidebarMenuParentItem;
}

export function NavParentItem({ menu }: SidebarParaentItemProps) {
  return (
    <Collapsible asChild className="group/collapsible">
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton tooltip={menu.title}>
            {menu.icon && <menu.icon />}

            <span>{menu.title}</span>

            <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
          </SidebarMenuButton>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <SidebarMenuSub>
            {menu.submenus.map((subItem) => (
              <NavLinkItem menu={subItem} key={subItem.key} />
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}
