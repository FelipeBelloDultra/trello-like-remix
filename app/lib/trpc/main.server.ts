import { createTRPCRouter } from "./trpc.server";

import { boardsRouter } from "~/services/boards.server";

export const appRouter = createTRPCRouter({
  boards: boardsRouter,
});

export type AppRouter = typeof appRouter;
