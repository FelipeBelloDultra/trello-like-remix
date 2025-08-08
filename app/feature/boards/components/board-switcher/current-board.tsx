import { AudioWaveform } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { getInitials } from "~/utils/strings";
import { cn } from "~/utils/tailwind";

interface BoardSelectedItemProps {
  board: {
    id: string;
    name: string;
    slug: string;
    imageUrl: string | null;
  } | null;
  isSelected?: boolean;
}

export function CurrentBoard({ board, isSelected = false }: BoardSelectedItemProps) {
  if (!board) {
    return <span className="truncate text-left text-muted-foreground">Select board</span>;
  }

  return (
    <>
      {board?.imageUrl ? (
        <Avatar className="rounded-lg size-6">
          <AvatarImage src={board.imageUrl} />
          <AvatarFallback>{getInitials(board.name)}</AvatarFallback>
        </Avatar>
      ) : (
        <span className="size-6 inline-flex items-center justify-center leading-none">
          <AudioWaveform size={16} />
        </span>
      )}

      <span className={cn("truncate text-left", isSelected && "underline text-muted-foreground")}>{board.name}</span>
    </>
  );
}
