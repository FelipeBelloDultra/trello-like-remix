import { protectedProcedure } from "~/lib/trpc/trpc.server";

import type { OrganizationModel } from "../models/organization-model";

export const fetchOrganizationsByUserServices = protectedProcedure.query(async ({ ctx }) => {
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
});
