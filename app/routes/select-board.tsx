import { isRouteErrorResponse, redirect } from "react-router";

import { boardSlugCookie } from "~/lib/cookies.server";
import { caller } from "~/lib/trpc/server";

import type { Route } from "./+types/select-board";

export async function loader(args: Route.LoaderArgs) {
  const api = await caller(args);
  const data = await api.boards.findOnyBySlugAndMemberId({ boardSlug: args.params.boardSlug });

  return redirect("/dash", {
    headers: {
      "Set-Cookie": await boardSlugCookie.serialize(data.slug),
    },
  });
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  if (isRouteErrorResponse(error)) {
    return (
      <>
        <h1>
          {error.status} {error.statusText}
        </h1>
        <p>{error.data}</p>
      </>
    );
  } else if (error instanceof Error) {
    return (
      <div>
        <h1>Error</h1>
        <p>{error.message}</p>
        <p>The stack trace is:</p>
        <pre>{error.stack}</pre>
      </div>
    );
  } else {
    return <h1>Unknown Error</h1>;
  }
}
