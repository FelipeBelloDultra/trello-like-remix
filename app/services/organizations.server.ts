import { TRPCError, type TRPCRouterRecord } from "@trpc/server";
import { z } from "zod";

import { protectedProcedure } from "~/lib/trpc/trpc.server";
import { Slug } from "~/utils/slug";

import type { OrganizationModel } from "~/feature/organizations/models/organization-model";

export const organizationsRouter = {
  findOneBySlugAndMemberId: protectedProcedure
    .input(
      z.object({
        organizationSlug: z.string(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const { organizationSlug } = input;
      const organization = await ctx.db.organization.findUnique({
        where: {
          slug: organizationSlug,
          members: {
            some: {
              userId: ctx.user.id,
            },
          },
        },
      });

      if (!organization) {
        throw new TRPCError({ code: "NOT_FOUND" });
      }

      return organization;
    }),

  listAllByUserId: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.user.id;

    const orgMembers = await ctx.db.organizationMember.findMany({
      where: {
        userId,
      },
      include: {
        role: {
          select: {
            isOwner: true,
          },
        },
        organization: {
          select: {
            id: true,
            name: true,
            slug: true,
            imageUrl: true,
          },
        },
      },
    });

    const grouped = orgMembers.reduce(
      (acc, { role, organization }) => {
        const target = role.isOwner ? acc.owner : acc.member;
        target.push({
          id: organization.id,
          name: organization.name,
          imageUrl: organization.imageUrl,
          slug: organization.slug,
        });

        return acc;
      },
      {
        owner: [] as Array<OrganizationModel>,
        member: [] as Array<OrganizationModel>,
      },
    );

    grouped.owner.sort((a, b) => a.name.localeCompare(b.name));
    grouped.member.sort((a, b) => a.name.localeCompare(b.name));

    return [
      ...(grouped.owner.length > 0 ? [{ isOwner: true, organizations: grouped.owner }] : []),
      ...(grouped.member.length > 0 ? [{ isOwner: false, organizations: grouped.member }] : []),
    ];
  }),
  createOrganization: protectedProcedure
    .input(
      z.object({
        name: z.string().min(5).max(255),
        description: z.string().max(255).min(10).nullable(),
        imageUrl: z.string().nullable(),
      }),
    )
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
    }),
} satisfies TRPCRouterRecord;
