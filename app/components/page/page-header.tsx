import { CardDescription, CardHeader, CardTitle } from "../ui/card";

interface PageHeaderProps {
  title: string;
  description?: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <CardHeader>
      <CardTitle className="text-xl md:text-2xl leading-none">{title}</CardTitle>

      {description && <CardDescription className="mt-1.5">{description}</CardDescription>}
    </CardHeader>
  );
}
