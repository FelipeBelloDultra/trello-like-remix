import { index, layout, route } from "@react-router/dev/routes";

import type { RouteConfig } from "@react-router/dev/routes";

export default [
  route("/api/auth/*", "routes/api/auth.ts"),
  route("/api/trpc/*", "routes/api/trpc.ts"),

  layout("layouts/public-layout.tsx", [index("routes/sign-in.tsx"), route("/sign-up", "routes/sign-up.tsx")]),

  layout("layouts/protected-layout.tsx", [
    layout("layouts/dashboard-layout.tsx", [
      route("/notifications", "routes/notifications.tsx"),
      route("/account", "routes/account.tsx"),
      route("/dash", "routes/home.tsx"),
      route("/create-board", "routes/create-board.tsx"),
    ]),

    route("/select-board/:boardSlug", "routes/select-board.tsx"),
  ]),

  route("*", "routes/catchall.tsx"),
] satisfies RouteConfig;
