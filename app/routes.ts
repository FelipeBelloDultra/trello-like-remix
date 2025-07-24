import { index, route } from "@react-router/dev/routes";

import type { RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/sign-in.tsx"),
  route("/sign-up", "routes/sign-up.tsx"),
  route("*", "catchall.tsx"),
] satisfies RouteConfig;
