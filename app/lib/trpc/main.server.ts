import { createTRPCRouter } from "./trpc.server";

import { greetingRouter } from "~/services/greeting.server";

export const appRouter = createTRPCRouter({
  greeting: greetingRouter,
});

export type AppRouter = typeof appRouter;
