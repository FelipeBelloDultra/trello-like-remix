import { protectedProcedure } from "~/lib/trpc/trpc.server";

export const fetchPermissionsService = protectedProcedure.query(async ({ ctx }) => {
  return await ctx.db.permission.findMany();
});
