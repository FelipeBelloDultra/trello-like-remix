import { createTRPCRouter } from "./trpc.server";

import { createOrganizationService } from "~/feature/organizations/services/create-organization.server";
import { fetchOrganizationsByUserServices } from "~/feature/organizations/services/fetch-organizations-by-user.server";
import { findMemberRoleByOrganizationService } from "~/feature/organizations/services/find-member-role-by-organization.server";
import { findOrganizationBySlugAndMemberIdService } from "~/feature/organizations/services/find-organization-by-slug-and-member-id.server";
import { createRoleService } from "~/feature/permissions/services/create-role.server";
import { fetchOrganizationRolesService } from "~/feature/permissions/services/fetch-organization-roles.server";
import { fetchPermissionsService } from "~/feature/permissions/services/fetch-permissions.server";

export const appRouter = createTRPCRouter({
  organizations: {
    create: createOrganizationService,
    findBySlugAndMemberId: findOrganizationBySlugAndMemberIdService,
    fetchAllByUserId: fetchOrganizationsByUserServices,

    members: {
      findRoleByOrganizationId: findMemberRoleByOrganizationService,
    },
  },

  permissions: {
    fetchRolesByOrganizationId: fetchOrganizationRolesService,
    createRole: createRoleService,
    fetchAll: fetchPermissionsService,
  },
});

export type AppRouter = typeof appRouter;
