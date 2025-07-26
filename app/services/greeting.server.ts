import { protectedProcedure, publicProcedure } from "~/lib/trpc/trpc.server";

import type { TRPCRouterRecord } from "@trpc/server";

export const greetingRouter = {
  hello: publicProcedure.query(() => {
    return "hello world";
  }),
  user: protectedProcedure.query(async ({ ctx }) => {
    const user = await ctx.db.user.findFirst({
      where: {
        id: ctx.user?.id,
      },
    });

    return user;
  }),
  test: protectedProcedure.query(async ({ ctx }) => {
    const a = await ctx.db.permission.findMany();

    return {
      userId: ctx.user.id,
      permissions: a,
    };
  }),
} satisfies TRPCRouterRecord;
