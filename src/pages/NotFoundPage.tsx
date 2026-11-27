import { Link } from "react-router";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <div className="max-w-3xl">
      <h1>Page not found</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        That address does not exist on this site.
      </p>
      <Button asChild className="mt-6">
        <Link to="/">Back to home</Link>
      </Button>
    </div>
  );
}
