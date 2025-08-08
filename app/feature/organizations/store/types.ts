import type { MemberRolesModel } from "../models/member-roles-model";
import type { AppAbility } from "~/lib/permissions/casl-ability";

export type OrganizationStore = {
  memberRoles: MemberRolesModel;
  currentSlug: string | null;
  ability: AppAbility;
};

export type OrganizationActions = {
  setMemberRoles(memberRoles: MemberRolesModel): void;
  setCurrentSlug(slug: string): void;
  setAbility(permissions: Array<string>): void;
};

export type OrganizationSlice = OrganizationActions & OrganizationStore;
