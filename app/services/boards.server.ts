import { z } from "zod";

import { protectedProcedure } from "~/lib/trpc/trpc.server";
import { Slug } from "~/utils/slug";

import type { TRPCRouterRecord } from "@trpc/server";

export const boardsRouter = {
  listAllByUserId: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.user.id;

    const boardMembers = await ctx.db.boardMember.findMany({
      where: {
        userId,
      },
      include: {
        role: true,
        board: true,
      },
    });

    return boardMembers.map(({ board, role }) => ({
      ...board,
      isOwner: role.isOwner,
    }));
  }),
  createBoard: protectedProcedure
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

        const slug = Slug.create(name);
        const existBySlug = await tx.board.findUnique({
          where: {
            slug: slug.value,
          },
        });

        if (existBySlug) {
          slug.addSuffix();
        }

        const board = await tx.board.create({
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
            description: "Full access to this board",
            boardId: board.id,
            isOwner: true,
          },
        });

        await tx.boardMember.create({
          data: {
            userId,
            boardId: board.id,
            roleId: ownerRole.id,
          },
        });

        return board;
      });
    }),
} satisfies TRPCRouterRecord;
