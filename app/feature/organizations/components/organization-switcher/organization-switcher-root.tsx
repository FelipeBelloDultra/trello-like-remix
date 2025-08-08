import { ChevronsUpDown, PlusCircle } from "lucide-react";
import { useMemo } from "react";
import { Link } from "react-router";

import { CurrentOrganization } from "./current-organization";
import { OrganizationSwitcherGroup } from "./organization-switcher-group";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { generateKey } from "~/utils/strings";

import type { OrganizationModel } from "../../models/organization-model";

type OrganizationSelectorData = {
  isOwner: boolean;
  organizations: OrganizationModel[];
}[];

interface OrganizationSelectorProps {
  organizationData: OrganizationSelectorData;
  currentSlug: string | null;
}

function generateOrganizationMap(organizationData: OrganizationSelectorData) {
  const map = new Map<string, OrganizationModel & { isOwner: boolean }>();

  for (const group of organizationData) {
    for (const organization of group.organizations) {
      map.set(organization.slug, { ...organization, isOwner: group.isOwner });
    }
  }
  return map;
}

export function OrganizationSwitcherRoot({ organizationData, currentSlug }: OrganizationSelectorProps) {
  const orgMap = useMemo(() => generateOrganizationMap(organizationData), [organizationData]);

  const slug = currentSlug ?? "";
  const selectedOrg = orgMap.get(slug) ?? null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex max-w-[200px] items-center gap-2 rounded p-1 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <CurrentOrganization organization={selectedOrg} />

        <ChevronsUpDown className="ml-auto size-4 text-muted-foreground shrink-0" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" alignOffset={-16} sideOffset={12} className="w-[200px]">
        {!!organizationData.length && (
          <>
            {organizationData.map(({ isOwner, organizations }) => (
              <OrganizationSwitcherGroup
                key={generateKey()}
                organizations={organizations}
                isOwner={isOwner}
                selectedId={selectedOrg?.id || null}
              />
            ))}

            <DropdownMenuSeparator />
          </>
        )}

        <DropdownMenuItem asChild>
          <Link to="/create-organization">
            <PlusCircle className="mr-2 size-4" />
            Create new
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
