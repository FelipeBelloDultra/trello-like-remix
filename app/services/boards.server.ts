import { TRPCError, type TRPCRouterRecord } from "@trpc/server";
import { z } from "zod";

import { protectedProcedure } from "~/lib/trpc/trpc.server";
import { Slug } from "~/utils/slug";

interface BoardSummary {
  id: string;
  name: string;
  slug: string;
  imageUrl: string | null;
}

export const boardsRouter = {
  findOnyBySlugAndMemberId: protectedProcedure
    .input(
      z.object({
        boardSlug: z.string(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const { boardSlug } = input;
      const board = await ctx.db.board.findUnique({
        where: {
          slug: boardSlug,
          members: {
            some: {
              userId: ctx.user.id,
            },
          },
        },
      });

      if (!board) {
        throw new TRPCError({ code: "NOT_FOUND" });
      }

      return board;
    }),

  listAllByUserId: protectedProcedure.query(async ({ ctx }) => {
    // throw new TRPCError({ code: "NOT_IMPLEMENTED" });
    const userId = ctx.user.id;

    const boardMembers = await ctx.db.boardMember.findMany({
      where: {
        userId,
      },
      include: {
        role: {
          select: {
            isOwner: true,
          },
        },
        board: {
          select: {
            id: true,
            name: true,
            slug: true,
            imageUrl: true,
          },
        },
      },
    });

    const grouped = boardMembers.reduce(
      (acc, { role, board }) => {
        const target = role.isOwner ? acc.owner : acc.member;
        target.push({
          id: board.id,
          name: board.name,
          imageUrl: board.imageUrl,
          slug: board.slug,
        });

        return acc;
      },
      {
        owner: [] as Array<BoardSummary>,
        member: [] as Array<BoardSummary>,
      },
    );

    grouped.owner.sort((a, b) => a.name.localeCompare(b.name));
    grouped.member.sort((a, b) => a.name.localeCompare(b.name));

    return [
      ...(grouped.owner.length > 0 ? [{ isOwner: true, boards: grouped.owner }] : []),
      ...(grouped.member.length > 0 ? [{ isOwner: false, boards: grouped.member }] : []),
    ];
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

        const slug = Slug.createFromText(name);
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

        const permissions = await tx.permission.findMany();
        await tx.rolePermission.createMany({
          data: permissions.map((p) => ({
            roleId: ownerRole.id,
            permissionId: p.id,
          })),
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
