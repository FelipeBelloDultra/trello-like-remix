import { Link } from "react-router";

import { CurrentOrganization } from "./current-organization";

import { DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel } from "~/components/ui/dropdown-menu";

import type { OrganizationModel } from "../../models/organization-model";

interface OrganizationListGroupProps {
  organizations: OrganizationModel[];
  isOwner: boolean;
  selectedId: string | null;
}

export function OrganizationSwitcherGroup({ organizations, isOwner, selectedId }: OrganizationListGroupProps) {
  const headingText = isOwner ? "My organizations (Owner)" : "Organizations involved (Member)";

  return (
    <DropdownMenuGroup>
      <DropdownMenuLabel className="text-muted-foreground text-xs">{headingText}</DropdownMenuLabel>

      {organizations.map((item) => (
        <DropdownMenuItem key={item.id} asChild disabled={selectedId === item.id}>
          <Link to={`/select-organization/${item.slug}`}>
            <CurrentOrganization organization={item} isSelected={selectedId === item.id} />
          </Link>
        </DropdownMenuItem>
      ))}
    </DropdownMenuGroup>
  );
}
