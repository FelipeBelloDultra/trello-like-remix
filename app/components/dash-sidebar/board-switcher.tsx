import { AudioWaveform, ChevronsUpDown, CirclePlus, Plus } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "../ui/sidebar";

interface BoardSwitcherProps {
  boards: {
    title: string;
    id: string;
    isOwner: boolean;
  }[];
}

const data: BoardSwitcherProps = {
  boards: [
    {
      id: "1",
      title: "test 1",
      isOwner: true,
    },
    {
      id: "2",
      title: "test 2",
      isOwner: true,
    },
    {
      id: "4",
      title: "test 4",
      isOwner: false,
    },
    {
      id: "3",
      title: "test 3",
      isOwner: true,
    },
    {
      id: "5",
      title: "test 5",
      isOwner: true,
    },
  ],
};

export function BoardSwitcher({ boards: _ }: BoardSwitcherProps) {
  const boards = data.boards;
  const { isMobile } = useSidebar();
  const [filteredBoards] = useState(boards);
  const [activeTeam, setActiveTeam] = useState(boards[0]);

  if (!activeTeam) {
    return null;
  }

  return (
    <SidebarGroup>
      <SidebarMenu>
        <SidebarGroupLabel className="flex justify-between items-center pr-1">
          Boards
          <Button size="icon" variant="ghost" className="size-6 cursor-pointer">
            <CirclePlus />
          </Button>
        </SidebarGroupLabel>

        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton
                size="lg"
                className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              >
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <AudioWaveform className="size-4" />
                </div>

                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">{activeTeam.title}</span>

                  {activeTeam.isOwner && <span className="truncate text-xs">(Owner)</span>}
                </div>

                <ChevronsUpDown className="ml-auto" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
              align="start"
              side={isMobile ? "bottom" : "right"}
              sideOffset={4}
            >
              <DropdownMenuLabel className="text-muted-foreground text-xs">boards</DropdownMenuLabel>

              {filteredBoards.map((team) => (
                <DropdownMenuItem key={team.id} onClick={() => setActiveTeam(team)} className="gap-2 p-2">
                  <div className="flex size-6 items-center justify-center rounded-md border">
                    <AudioWaveform className="size-3.5 shrink-0" />
                  </div>

                  {team.title}
                </DropdownMenuItem>
              ))}

              <DropdownMenuSeparator />

              <DropdownMenuItem className="gap-2 p-2" asChild>
                <Link to="/new-board">
                  <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
                    <Plus className="size-4" />
                  </div>

                  <div className="text-muted-foreground font-medium">Add board</div>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}
