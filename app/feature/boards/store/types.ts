import type { MemberRolesModel } from "../models/member-roles-model";

export type BoardStore = {
  memberRoles: MemberRolesModel;
  currentSlug: string | null;
};

export type BoardActions = {
  setMemberRoles(memberRoles: MemberRolesModel): void;
  setCurrentSlug(slug: string): void;
};

export type BoardSlice = BoardActions & BoardStore;
