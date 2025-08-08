import { Link } from "react-router";

import { CurrentBoard } from "./current-board";

import { DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel } from "~/components/ui/dropdown-menu";

interface BoardListGroupProps {
  boards: {
    id: string;
    name: string;
    slug: string;
    imageUrl: string | null;
  }[];
  isOwner: boolean;
  selectedId: string | null;
}

export function BoardSwitcherGroup({ boards, isOwner, selectedId }: BoardListGroupProps) {
  const headingText = isOwner ? "My boards (Owner)" : "Boards involved (Member)";

  return (
    <DropdownMenuGroup>
      <DropdownMenuLabel className="text-muted-foreground text-xs">{headingText}</DropdownMenuLabel>

      {boards.map((item) => (
        <DropdownMenuItem key={item.id} asChild disabled={selectedId === item.id}>
          <Link to={`/select-board/${item.slug}`}>
            <CurrentBoard board={item} isSelected={selectedId === item.id} />
          </Link>
        </DropdownMenuItem>
      ))}
    </DropdownMenuGroup>
  );
}
