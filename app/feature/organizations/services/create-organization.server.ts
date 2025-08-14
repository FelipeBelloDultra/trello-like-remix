import { createOrganizationSchema } from "../schemas/create-organization";

import { protectedProcedure } from "~/lib/trpc/trpc.server";
import { Slug } from "~/utils/slug";

export const createOrganizationService = protectedProcedure
  .input(createOrganizationSchema)
  .mutation(async ({ ctx, input }) => {
    const userId = ctx.user.id;

    return await ctx.db.$transaction(async (tx) => {
      const { description, imageUrl, name } = input;

      const slug = Slug.createFromText(name);
      const existBySlug = await tx.organization.findUnique({
        where: {
          slug: slug.value,
        },
      });

      if (existBySlug) {
        slug.addSuffix();
      }

      const organization = await tx.organization.create({
        data: {
          name,
          description,
          imageUrl,
          slug: slug.value,
        },
      });

      const ownerRole = await tx.role.create({
        data: {
          name: "Owner",
          description: "Full access to this organization",
          organizationId: organization.id,
          isOwner: true,
        },
      });

      const permissions = await tx.permission.findMany();
      await tx.rolePermission.createMany({
        data: permissions.map((p) => ({
          roleId: ownerRole.id,
          permissionId: p.id,
        })),
      });

      await tx.organizationMember.create({
        data: {
          userId,
          organizationId: organization.id,
          roleId: ownerRole.id,
        },
      });

      return organization;
    });
  });
