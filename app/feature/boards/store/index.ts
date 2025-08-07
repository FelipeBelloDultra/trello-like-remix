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

  setMemberRoles(memberRoles) {
    set((prevState) => {
      prevState.board.memberRoles = memberRoles;
    });
  },
});
