import { Card, CardContent } from "../ui/card";

import type { PageFooter } from "./page-footer";
import type { PageHeader } from "./page-header";
import type { ReactNode } from "react";

interface PageRootProps {
  children: ReactNode;
  header?: ReturnType<typeof PageHeader>;
  footer?: ReturnType<typeof PageFooter>;
}

export function PageRoot({ children, header, footer }: PageRootProps) {
  return (
    <Card className="max-w-[1000px] w-full mx-auto flex flex-col mt-20">
      {header && header}

      <CardContent>{children}</CardContent>

      {footer && footer}
    </Card>
  );
}
