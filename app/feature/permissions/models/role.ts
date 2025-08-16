import type { Permission } from "./permission";

export interface Role {
  id: string;
  isOwner: boolean;
  name: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
  permissions: Array<Permission>;
}
