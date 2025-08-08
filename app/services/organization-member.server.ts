import { TRPCError, type TRPCRouterRecord } from "@trpc/server";

import { protectedProcedure } from "~/lib/trpc/trpc.server";

export const organizationMembersRouter = {
  loadRoleByOrganization: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.user.id;
    const organizationSlug = ctx.organizationSlug;

    if (!organizationSlug) {
      throw new TRPCError({ code: "UNAUTHORIZED" });
    }

    const organization = await ctx.db.organization.findUnique({
      where: {
        slug: organizationSlug,
      },
    });

    if (!organization) {
      throw new TRPCError({ code: "UNAUTHORIZED" });
    }

    const organizationMemberData = await ctx.db.organizationMember.findUnique({
      where: {
        userId_organizationId: {
          organizationId: organization.id,
          userId,
        },
      },
      select: {
        role: {
          select: {
            id: true,
            name: true,
            description: true,
            isOwner: true,
            permissions: {
              select: {
                permission: {
                  select: {
                    action: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!organizationMemberData) {
      throw new TRPCError({ code: "UNAUTHORIZED" });
    }
    const { permissions: rawPermissions, ...role } = organizationMemberData.role;

    return {
      role: {
        ...role,
        permissions: rawPermissions.map((p) => p.permission.action),
      },
    };
  }),
} satisfies TRPCRouterRecord;
