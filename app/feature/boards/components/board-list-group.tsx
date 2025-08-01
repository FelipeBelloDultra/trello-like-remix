import { AudioWaveform, CheckIcon } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { CommandGroup, CommandItem } from "~/components/ui/command";
import { getInitials } from "~/utils/strings";

interface BoardListGroupProps {
  isOwner: boolean;
  boards: {
    id: string;
    name: string;
    slug: string;
    imageUrl: string | null;
  }[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function BoardListGroup({ boards, isOwner, onSelect, selectedId }: BoardListGroupProps) {
  const headingText = isOwner ? "My boards (Owner)" : "Boards involved (Member)";

  return (
    <CommandGroup heading={headingText}>
      {boards.map((item) => (
        <CommandItem
          key={item.id}
          value={item.id}
          onSelect={onSelect}
          keywords={[item.name]}
          disabled={item.id === selectedId}
        >
          {item.imageUrl ? (
            <Avatar className="rounded-lg size-6">
              <AvatarImage src={item.imageUrl} />
              <AvatarFallback>{getInitials(item.name)}</AvatarFallback>
            </Avatar>
          ) : (
            <span className="size-6 inline-flex items-center justify-center leading-none">
              <AudioWaveform size={16} />
            </span>
          )}

          {item.name}

          {selectedId === item.id && <CheckIcon size={16} className="ml-auto" />}
        </CommandItem>
      ))}
    </CommandGroup>
  );
}
