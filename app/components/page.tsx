import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

import type { ReactNode } from "react";

interface PageProps {
  children: ReactNode;
}

export function Page({ children }: PageProps) {
  return (
    <Card className="mt-10 md:px-2 md:mt-12 max-w-4xl w-full mx-auto flex flex-col">
      <CardHeader>
        <CardTitle>Header</CardTitle>
        <CardDescription>Text description</CardDescription>
      </CardHeader>

      <CardContent>{children}</CardContent>
    </Card>
  );
}
