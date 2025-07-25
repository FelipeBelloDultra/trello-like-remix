import { index, layout, prefix, route } from "@react-router/dev/routes";

import type { RouteConfig } from "@react-router/dev/routes";

export default [
  route("/api/auth/*", "routes/api/auth.ts"),

  route("*", "catchall.tsx"),
  index("routes/sign-in.tsx"),
  route("/sign-up", "routes/sign-up.tsx"),

  ...prefix("dash", [
    layout("layouts/dashboard-layout.tsx", [index("routes/example.tsx"), route("/example-2", "routes/example-2.tsx")]),
  ]),
] satisfies RouteConfig;
