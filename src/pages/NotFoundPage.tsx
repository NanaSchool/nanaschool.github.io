import { Link } from "react-router";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/content/site";

export function NotFoundPage() {
  return (
    <>
      <Seo
        title={pageMeta.notFound.title}
        description={pageMeta.notFound.description}
      />
      <div className="max-w-xl py-8">
        <p className="text-sm font-semibold tracking-[0.16em] text-warm uppercase">
          404
        </p>
        <h1 className="mt-3">Page not found</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          That address does not exist on this site.
        </p>
        <Button asChild className="mt-8">
          <Link to="/">Back to home</Link>
        </Button>
      </div>
    </>
  );
}
