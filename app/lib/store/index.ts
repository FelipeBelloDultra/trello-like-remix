import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

import { createAuthenticationSlice } from "~/feature/authentication/store";
import { createBoardSlice } from "~/feature/boards/store";

import type { Store } from "./types";

export const useStore = create<Store>()(
  immer((...params) => ({
    authentication: createAuthenticationSlice(...params),
    board: createBoardSlice(...params),
  })),
);
