import type { StateCreator } from "zustand";
import type { AuthenticationSlice } from "~/feature/authentication/store/types";
import type { OrganizationSlice } from "~/feature/organizations/store/types";

export type Store = {
  authentication: AuthenticationSlice;
  organization: OrganizationSlice;
};

export type StoreSlice<SliceType> = StateCreator<Store, [["zustand/immer", never]], [], SliceType>;
