import { createCookie } from "react-router";

export const boardSlugCookie = createCookie("board_slug", {
  path: "/",
  httpOnly: false,
  secure: true,
  sameSite: "lax",
});
