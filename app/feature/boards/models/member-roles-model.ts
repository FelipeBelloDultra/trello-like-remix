export interface MemberRolesModel {
  id: string;
  name: string;
  isOwner: boolean;
  description: string | null;
  permissions: Array<string>;
}
