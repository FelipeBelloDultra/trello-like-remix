import { fetchRequestHandler } from "@trpc/server/adapters/fetch";

import { appRouter } from "~/lib/trpc/main.server";
import { createTRPCContext } from "~/lib/trpc/trpc.server";

import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";

export const loader = async (args: LoaderFunctionArgs) => handleRequest(args);

export const action = async (args: ActionFunctionArgs) => handleRequest(args);

function handleRequest(args: LoaderFunctionArgs | ActionFunctionArgs) {
  return fetchRequestHandler({
    endpoint: "/api/trpc",
    req: args.request,
    router: appRouter,
    createContext: () =>
      createTRPCContext({
        headers: args.request.headers,
      }),
  });
}
