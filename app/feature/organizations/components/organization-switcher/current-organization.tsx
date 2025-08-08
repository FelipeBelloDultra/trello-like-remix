import { AudioWaveform } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { getInitials } from "~/utils/strings";
import { cn } from "~/utils/tailwind";

import type { OrganizationModel } from "../../models/organization-model";

interface OrganizationSelectedItemProps {
  organization: OrganizationModel | null;
  isSelected?: boolean;
}

export function CurrentOrganization({ organization, isSelected = false }: OrganizationSelectedItemProps) {
  if (!organization) {
    return <span className="truncate text-left text-muted-foreground">Select organization</span>;
  }

  return (
    <>
      {organization?.imageUrl ? (
        <Avatar className="rounded-lg size-6">
          <AvatarImage src={organization.imageUrl} />
          <AvatarFallback>{getInitials(organization.name)}</AvatarFallback>
        </Avatar>
      ) : (
        <span className="size-6 inline-flex items-center justify-center leading-none">
          <AudioWaveform size={16} />
        </span>
      )}

      <span className={cn("truncate text-left", isSelected && "underline text-muted-foreground")}>
        {organization.name}
      </span>
    </>
  );
}
