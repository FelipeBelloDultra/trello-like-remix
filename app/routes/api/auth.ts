import { auth } from "~/lib/auth.server";

import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";

export const loader = async ({ request }: LoaderFunctionArgs) => auth.handler(request);

export const action = async ({ request }: ActionFunctionArgs) => auth.handler(request);
