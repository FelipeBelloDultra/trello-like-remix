import { createCookie } from "react-router";

export const organizationSlugCookie = createCookie("organization_slug", {
  path: "/",
  httpOnly: false,
  secure: true,
  sameSite: "lax",
});
