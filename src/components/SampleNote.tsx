import { site } from "@/content/site";
import { Badge } from "@/components/ui/badge";

export function SampleNote({ children }: { children?: string }) {
  return (
    <p className="mt-10 flex max-w-3xl flex-wrap items-center gap-2 text-sm text-muted-foreground">
      <Badge variant="outline">Sample</Badge>
      <span>{children ?? site.placeholderNote}</span>
    </p>
  );
}
