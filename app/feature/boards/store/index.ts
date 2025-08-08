import { defineAbilitiesFor } from "~/lib/permissions/casl-ability";

import type { BoardSlice } from "./types";
import type { StoreSlice } from "~/lib/store/types";

const DEFAULT_ROLES = {
  id: "",
  isOwner: false,
  description: "",
  name: "",
  permissions: [],
};

export const createBoardSlice: StoreSlice<BoardSlice> = (set) => ({
  memberRoles: DEFAULT_ROLES,
  currentSlug: null,
  ability: defineAbilitiesFor(DEFAULT_ROLES.permissions),

  setMemberRoles(memberRoles) {
    set((prevState) => {
      prevState.board.memberRoles = memberRoles;
    });
  },
  setCurrentSlug(slug) {
    set((prevState) => {
      prevState.board.currentSlug = slug;
    });
  },
  setAbility(permissions) {
    set((prevState) => {
      prevState.board.ability = defineAbilitiesFor(permissions);
    });
  },
});
