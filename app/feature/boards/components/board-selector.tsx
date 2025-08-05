import { CirclePlus } from "lucide-react";
import { useCallback, useId, useMemo, useState } from "react";
import { Link } from "react-router";

import { BoardListGroup } from "./board-list-group";
import { BoardSelectorTrigger } from "./board-selector-trigger";

import { Button } from "~/components/ui/button";
import { Command, CommandEmpty, CommandInput, CommandList } from "~/components/ui/command";
import { Label } from "~/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover";
import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem, useSidebar } from "~/components/ui/sidebar";
import { cn } from "~/utils/tailwind";

interface BoardSummary {
  id: string;
  name: string;
  slug: string;
  imageUrl: string | null;
}

type BoardSelectorData = {
  isOwner: boolean;
  boards: BoardSummary[];
}[];

interface BoardSelectorProps {
  boardData: BoardSelectorData;
}

function generateBoardMap(boardData: BoardSelectorData) {
  const map = new Map<string, BoardSummary & { isOwner: boolean }>();

  for (const group of boardData) {
    for (const board of group.boards) {
      map.set(board.id, { ...board, isOwner: group.isOwner });
    }
  }
  return map;
}

export function BoardSelector({ boardData }: BoardSelectorProps) {
  const { open: isSidebarOpen, isMobile } = useSidebar();
  const [open, setOpen] = useState<boolean>(false);
  const [selectedBoard, setSelectedBoard] = useState<BoardSummary | null>(null);
  const id = useId();
  const shouldNotShowMobileAvatar = isSidebarOpen || isMobile;

  const boardMap = useMemo(() => generateBoardMap(boardData), [boardData]);

  const handleSelectBoard = useCallback(
    (id: string) => {
      const board = boardMap.get(id) || null;

      setSelectedBoard(board);
      setOpen(false);
    },
    [boardMap],
  );

  return (
    <SidebarGroup>
      <SidebarMenu>
        <SidebarGroupLabel className="flex justify-between items-center pr-1" asChild>
          <Label htmlFor={id}>
            Boards
            <Button size="icon" variant="ghost" className="size-6 cursor-pointer" asChild>
              <Link to="/create-board">
                <CirclePlus />
              </Link>
            </Button>
          </Label>
        </SidebarGroupLabel>

        <SidebarMenuItem className={cn(!shouldNotShowMobileAvatar && "size-8")}>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                id={id}
                variant="outline"
                role="combobox"
                aria-expanded={open}
                className={cn(
                  "bg-background hover:bg-background border-input w-full justify-between px-3 font-normal outline-offset-0 outline-none focus-visible:outline-[3px]",
                  !shouldNotShowMobileAvatar && "p-0 size-8",
                )}
              >
                <BoardSelectorTrigger shouldCompact={!shouldNotShowMobileAvatar} selectedBoard={selectedBoard} />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="border-input w-full min-w-[var(--radix-popper-anchor-width)] p-0"
              align="start"
              side={isMobile ? "bottom" : "right"}
            >
              <Command>
                <CommandInput placeholder="Search board..." />
                <CommandList>
                  <CommandEmpty>No boards found.</CommandEmpty>
                  {boardData.map((board, id) => (
                    <BoardListGroup
                      key={id}
                      boards={board.boards}
                      isOwner={board.isOwner}
                      onSelect={handleSelectBoard}
                      selectedId={selectedBoard?.id ?? null}
                    />
                  ))}
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}
