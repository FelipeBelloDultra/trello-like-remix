import { defineAbilitiesFor } from "~/lib/permissions/casl-ability";

import type { OrganizationSlice } from "./types";
import type { StoreSlice } from "~/lib/store/types";

const DEFAULT_ROLES = {
  id: "",
  isOwner: false,
  description: "",
  name: "",
  permissions: [],
};

export const createOrganizationSlice: StoreSlice<OrganizationSlice> = (set) => ({
  memberRoles: DEFAULT_ROLES,
  currentSlug: null,
  ability: defineAbilitiesFor(DEFAULT_ROLES.permissions),

  setMemberRoles(memberRoles) {
    set((prevState) => {
      prevState.organization.memberRoles = memberRoles;
    });
  },
  setCurrentSlug(slug) {
    set((prevState) => {
      prevState.organization.currentSlug = slug;
    });
  },
  setAbility(permissions) {
    set((prevState) => {
      prevState.organization.ability = defineAbilitiesFor(permissions);
    });
  },
});
