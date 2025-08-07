export interface MemberRolesModel {
  id: string;
  name: string;
  isOwner: boolean;
  description: string;
  permissions: Array<string>;
}
