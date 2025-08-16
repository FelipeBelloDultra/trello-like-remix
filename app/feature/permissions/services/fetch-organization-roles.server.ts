import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { protectedProcedure } from "~/lib/trpc/trpc.server";

export const fetchOrganizationRolesService = protectedProcedure
  .input(
    z.object({
      page: z.number().min(1).default(1),
      limit: z.number().min(1).max(100).default(10),
      orderBy: z.enum(["createdAt", "name"]).default("createdAt"),
      sort: z.enum(["asc", "desc"]).default("desc"),
    }),
  )
  .query(async ({ ctx, input }) => {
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

    const [total, roles] = await Promise.all([
      db.role.count({ where: { organizationId: org.id } }),
      db.role.findMany({
        where: { organizationId: org.id },
        include: {
          permissions: {
            include: {
              permission: true,
            },
          },
        },
        orderBy: { [input.orderBy]: input.sort },
        skip: (input.page - 1) * input.limit,
        take: input.limit,
      }),
    ]);

    return {
      roles: roles.map((role) => ({
        id: role.id,
        name: role.name,
        description: role.description,
        isOwner: role.isOwner,
        createdAt: role.createdAt,
        updatedAt: role.updatedAt,
        permissions: role.permissions.map((rp) => rp.permission),
      })),
      total,
    };
  });
