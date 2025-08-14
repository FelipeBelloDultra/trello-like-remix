import { TRPCError } from "@trpc/server";
import z from "zod";

import { protectedProcedure } from "~/lib/trpc/trpc.server";

export const findOrganizationBySlugAndMemberIdService = protectedProcedure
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
  });
