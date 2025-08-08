import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

import type { ReactNode } from "react";

interface PageProps {
  children: ReactNode;
}

export function Page({ children }: PageProps) {
  return (
    <Card className="max-w-4xl w-full mx-auto flex flex-col">
      <CardHeader>
        <CardTitle>Header</CardTitle>
        <CardDescription>Text description</CardDescription>
      </CardHeader>

      <CardContent>{children}</CardContent>
    </Card>
  );
}
