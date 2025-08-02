import type { StateCreator } from "zustand";
import type { AuthenticationSlice } from "~/feature/authentication/store/types";
import type { BoardSlice } from "~/feature/boards/store/types";

export type Store = {
  authentication: AuthenticationSlice;
  board: BoardSlice;
};

export type StoreSlice<SliceType> = StateCreator<Store, [["zustand/immer", never]], [], SliceType>;
