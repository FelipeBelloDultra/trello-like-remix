import { TRPCError } from "@trpc/server";

import { protectedProcedure } from "~/lib/trpc/trpc.server";

export const fetchOrganizationRolesService = protectedProcedure.query(async ({ ctx }) => {
  const { db, organizationSlug } = ctx;

  if (!organizationSlug) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }

  const org = await db.organization.findUnique({
    where: { slug: organizationSlug },
  });

  if (!org) {
    throw new TRPCError({
      code: "NOT_FOUND",
      message: "Organization not found",
    });
  }

  const roles = await db.role.findMany({
    where: { organizationId: org.id },
    include: {
      permissions: {
        include: {
          permission: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return roles.map((role) => ({
    id: role.id,
    name: role.name,
    description: role.description,
    isOwner: role.isOwner,
    createdAt: role.createdAt,
    updatedAt: role.updatedAt,
    permissions: role.permissions.map((rp) => rp.permission),
  }));
});
