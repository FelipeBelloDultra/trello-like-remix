import { AudioWaveform, ChevronsUpDown, GalleryVerticalEnd } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { getInitials } from "~/utils/strings";
import { cn } from "~/utils/tailwind";

interface BoardSelectorTriggerProps {
  shouldCompact: boolean;
  selectedBoard: {
    imageUrl: string | null;
    name: string;
  } | null;
}

function renderBoardAvatar(board: BoardSelectorTriggerProps["selectedBoard"] | null) {
  if (!board) return null;

  if (!board.imageUrl) {
    return (
      <span className="size-6 inline-flex items-center justify-center">
        <AudioWaveform size={16} />
      </span>
    );
  }

  return (
    <Avatar className="rounded-lg size-6">
      <AvatarImage src={board.imageUrl} />
      <AvatarFallback>{getInitials(board.name)}</AvatarFallback>
    </Avatar>
  );
}

export function BoardSelectorTrigger({ selectedBoard, shouldCompact }: BoardSelectorTriggerProps) {
  if (shouldCompact) {
    return (
      <div className="w-full h-full inline-flex items-center justify-center">
        {selectedBoard ? renderBoardAvatar(selectedBoard) : <GalleryVerticalEnd className="size-6" />}
      </div>
    );
  }

  return (
    <>
      <span className="flex min-w-0 items-center gap-2">
        {renderBoardAvatar(selectedBoard)}

        <span className={cn("truncate", !selectedBoard && "text-muted-foreground")}>
          {selectedBoard?.name ?? "Select board"}
        </span>
      </span>

      <ChevronsUpDown size={16} className="text-muted-foreground/80 shrink-0" aria-hidden="true" />
    </>
  );
}
