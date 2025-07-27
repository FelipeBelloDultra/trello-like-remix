import type { StateCreator } from "zustand";
import type { AuthenticationSlice } from "~/feature/authentication/store/types";

export type Store = {
  authentication: AuthenticationSlice;
};

export type StoreSlice<SliceType> = StateCreator<Store, [["zustand/immer", never]], [], SliceType>;
