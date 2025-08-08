import { createTRPCRouter } from "./trpc.server";

import { organizationMembersRouter } from "~/services/organization-member.server";
import { organizationsRouter } from "~/services/organizations.server";

export const appRouter = createTRPCRouter({
  organizations: organizationsRouter,
  organizationMember: organizationMembersRouter,
});

export type AppRouter = typeof appRouter;
