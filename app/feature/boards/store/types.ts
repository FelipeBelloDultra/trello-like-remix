import type { MemberRolesModel } from "../models/member-roles-model";

export type BoardStore = {
  memberRoles: MemberRolesModel;
};

export type BoardActions = {
  setMemberRoles(memberRoles: MemberRolesModel): void;
};

export type BoardSlice = BoardActions & BoardStore;
