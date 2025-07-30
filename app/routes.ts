import { index, layout, prefix, route } from "@react-router/dev/routes";

import type { RouteConfig } from "@react-router/dev/routes";

export default [
  route("/api/auth/*", "routes/api/auth.ts"),
  route("/api/trpc/*", "routes/api/trpc.ts"),

  layout("layouts/public-layout.tsx", [index("routes/sign-in.tsx"), route("/sign-up", "routes/sign-up.tsx")]),

  layout("layouts/protected-layout.tsx", [
    layout("layouts/dashboard-layout.tsx", [
      ...prefix("dash", [index("routes/example.tsx"), route("/example-2", "routes/example-2.tsx")]),
      route("/notifications", "routes/notifications.tsx"),
    ]),
  ]),

  route("*", "routes/catchall.tsx"),
] satisfies RouteConfig;
