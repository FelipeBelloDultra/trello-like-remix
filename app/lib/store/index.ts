import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

import { createAuthenticationSlice } from "~/feature/authentication/store";
import { createOrganizationSlice } from "~/feature/organizations/store";

import type { Store } from "./types";

export const useStore = create<Store>()(
  immer((...params) => ({
    authentication: createAuthenticationSlice(...params),
    organization: createOrganizationSlice(...params),
  })),
);
