import { ChevronRight } from "lucide-react";
import { NavLink } from "react-router";

import { NavLinkItem } from "./nav-link-item";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, useSidebar } from "../ui/sidebar";

import { useIsMobile } from "~/hooks/use-mobile";

import type { SidebarMenuParentItem } from "~/utils/menus";

interface SidebarParentItemProps {
  menu: SidebarMenuParentItem;
}

export function NavParentItem({ menu }: SidebarParentItemProps) {
  const { open } = useSidebar();
  const isMobile = useIsMobile();

  const shouldNotShowDropdownMenu = open || isMobile;

  return (
    <Collapsible asChild className="group/collapsible">
      <SidebarMenuItem>
        {shouldNotShowDropdownMenu ? (
          <CollapsibleTrigger asChild>
            <SidebarMenuButton tooltip={menu.title}>
              {menu.icon && <menu.icon />}

              <span>{menu.title}</span>

              <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
            </SidebarMenuButton>
          </CollapsibleTrigger>
        ) : (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton tooltip={menu.title}>
                {menu.icon && <menu.icon />}

                <span>{menu.title}</span>

                <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
              side="right"
              align="end"
              sideOffset={4}
            >
              <DropdownMenuGroup>
                {menu.submenus.map((subItem) => (
                  <DropdownMenuItem key={subItem.key} asChild>
                    <NavLink to={subItem.path}>
                      <span>{subItem.title}</span>
                    </NavLink>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {shouldNotShowDropdownMenu && (
          <CollapsibleContent>
            <SidebarMenuSub>
              {menu.submenus.map((subItem) => (
                <NavLinkItem menu={subItem} key={subItem.key} />
              ))}
            </SidebarMenuSub>
          </CollapsibleContent>
        )}
      </SidebarMenuItem>
    </Collapsible>
  );
}
