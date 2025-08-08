import { redirect } from "react-router";

import { boardSlugCookie } from "~/lib/cookies.server";
import { caller } from "~/lib/trpc/server";

import type { Route } from "./+types/select-board";

export async function loader(args: Route.LoaderArgs) {
  const api = await caller(args);
  const board = await api.boards.findOnyBySlugAndMemberId({ boardSlug: args.params.boardSlug });

  return redirect("/dash", {
    headers: {
      "Set-Cookie": await boardSlugCookie.serialize(board.slug),
    },
  });
}

// TODO::: Adding error boundary here
