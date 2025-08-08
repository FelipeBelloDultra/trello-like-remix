import { TRPCError, type TRPCRouterRecord } from "@trpc/server";

import { protectedProcedure } from "~/lib/trpc/trpc.server";

export const boardMembersRouter = {
  loadRoleByBoard: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.user.id;
    const boardSlug = ctx.boardSlug;

    if (!boardSlug) {
      throw new TRPCError({ code: "UNAUTHORIZED" });
    }

    const board = await ctx.db.board.findUnique({
      where: {
        slug: boardSlug,
      },
    });

    if (!board) {
      throw new TRPCError({ code: "UNAUTHORIZED" });
    }

    const boardMemberData = await ctx.db.boardMember.findUnique({
      where: {
        userId_boardId: {
          boardId: board.id,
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

    if (!boardMemberData) {
      throw new TRPCError({ code: "UNAUTHORIZED" });
    }
    const { permissions: rawPermissions, ...role } = boardMemberData.role;

    return {
      role: {
        ...role,
        permissions: rawPermissions.map((p) => p.permission.action),
      },
    };
  }),
} satisfies TRPCRouterRecord;
