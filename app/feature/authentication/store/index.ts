import type { AuthenticationSlice } from "./types";
import type { StoreSlice } from "~/lib/store/types";

const defaultAuthenticatedUserValues = {
  id: "",
  name: "",
  email: "",
  image: undefined,
  createdAt: new Date(),
  updatedAt: new Date(),
};

export const createAuthenticationSlice: StoreSlice<AuthenticationSlice> = (set) => ({
  authenticatedUser: defaultAuthenticatedUserValues,

  isAuthenticated: false,

  setIsAuthenticated(isAuthenticated) {
    set((prevState) => {
      prevState.authentication.isAuthenticated = isAuthenticated;
    });
  },

  setAuthenticatedUser(user) {
    set((prevState) => {
      prevState.authentication.authenticatedUser = user;
    });
  },

  setSignedOut() {
    set((prevState) => {
      prevState.authentication.authenticatedUser = defaultAuthenticatedUserValues;
      prevState.authentication.isAuthenticated = false;
    });
  },
});
