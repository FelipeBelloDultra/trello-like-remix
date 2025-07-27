import type { AuthenticatedUserModel } from "../models/authenticated-user-model";

export type AuthenticationStore = {
  authenticatedUser: AuthenticatedUserModel;
  isAuthenticated: boolean;
};

export type AuthenticationActions = {
  setIsAuthenticated(isAuthenticated: boolean): void;
  setAuthenticatedUser(user: AuthenticatedUserModel): void;
  setSignedOut(): void;
};

export type AuthenticationSlice = AuthenticationActions & AuthenticationStore;
