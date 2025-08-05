import { ChevronRight } from "lucide-react";
import { useMemo } from "react";

import { NavLinkItem } from "./nav-link-item";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, useSidebar } from "../ui/sidebar";

import type { SidebarMenuParentItem } from "~/utils/menus";

interface SidebarParentItemProps {
  menu: SidebarMenuParentItem;
  pathname: string;
  openedKey?: string | null;
  onChangeOpenedKey: (key: string | null) => void;
}

export function NavParentItem({ menu, pathname, onChangeOpenedKey, openedKey }: SidebarParentItemProps) {
  const { open, isMobile } = useSidebar();

  const isAnySubmenuActive = useMemo(() => {
    return menu.submenus.some((sub) => pathname === sub.path);
  }, [menu, pathname]);

  const isOpen = isAnySubmenuActive || openedKey === menu.key;
  const shouldNotShowDropdownMenu = open || isMobile;

  function handleOpenChanged(nextState: boolean) {
    if (isAnySubmenuActive) return;

    onChangeOpenedKey(nextState ? menu.key : null);
  }

  return (
    <Collapsible asChild className="group/collapsible" open={isOpen} onOpenChange={handleOpenChanged}>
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
                  <NavLinkItem menu={subItem} key={subItem.key} isDropdown />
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
