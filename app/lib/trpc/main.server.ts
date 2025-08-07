import { createTRPCRouter } from "./trpc.server";

import { boardMembersRouter } from "~/services/board-member.server";
import { boardsRouter } from "~/services/boards.server";

export const appRouter = createTRPCRouter({
  boards: boardsRouter,
  boardMember: boardMembersRouter,
});

export type AppRouter = typeof appRouter;
