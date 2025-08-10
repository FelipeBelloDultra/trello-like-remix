import { CardFooter } from "../ui/card";

import type { ReactNode } from "react";

interface PageFooterProps {
  children: ReactNode;
}

export function PageFooter({ children }: PageFooterProps) {
  return <CardFooter>{children}</CardFooter>;
}
