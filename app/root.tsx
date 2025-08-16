// TODO::: remove lucide icons

import {
  CheckCircleIcon,
  CircleAlertIcon,
  CircleXIcon,
  LoaderCircleIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react";
import { NuqsAdapter } from "nuqs/adapters/react-router/v7";
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

import { Toaster } from "./components/ui/sonner";
import { TRPCReactProvider } from "./lib/trpc/react";

import type { Route } from "./+types/root";

import "./styles/app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <Toaster
          position="bottom-right"
          duration={2500} // 2.5 seconds
          icons={{
            success: <CheckCircleIcon className="size-5 text-primary" />,
            error: <CircleXIcon className="size-5 text-destructive" />,
            warning: <TriangleAlertIcon className="size-5 text-yellow-500" />,
            info: <CircleAlertIcon className="size-5 text-blue-500" />,
            loading: <LoaderCircleIcon className="size-5 animate-spin" />,
            close: <XIcon className="size-3" />,
          }}
        />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <TRPCReactProvider>
      <NuqsAdapter>
        <Outlet />
      </NuqsAdapter>
    </TRPCReactProvider>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details = error.status === 404 ? "The requested page could not be found." : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
