import { ChevronsUpDown, PlusCircle } from "lucide-react";
import { useMemo } from "react";
import { Link } from "react-router";

import { BoardSwitcherGroup } from "./board-switcher-group";
import { CurrentBoard } from "./current-board";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { generateKey } from "~/utils/strings";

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

export function BoardSwitcherRoot({ boardData }: BoardSelectorProps) {
  const boardMap = useMemo(() => generateBoardMap(boardData), [boardData]);
  const id = "7574f50f-7f79-45c4-9fe0-dbe967633f6d";
  const selectedBoard = boardMap.get(id) ?? null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex max-w-[200px] items-center gap-2 rounded p-1 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <CurrentBoard board={selectedBoard} />

        <ChevronsUpDown className="ml-auto size-4 text-muted-foreground shrink-0" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" alignOffset={-16} sideOffset={12} className="w-[200px]">
        {!!boardData.length && (
          <>
            {boardData.map(({ boards, isOwner }) => (
              <BoardSwitcherGroup key={generateKey()} boards={boards} isOwner={isOwner} selectedId={id} />
            ))}

            <DropdownMenuSeparator />
          </>
        )}

        <DropdownMenuItem asChild>
          <Link to="/create-board">
            <PlusCircle className="mr-2 size-4" />
            Create new
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
