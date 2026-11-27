import { useState } from "react";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { demoMeta } from "@/content/demo/meta";

const comingSoon =
  "Coming soon. Sign in with Google is not connected, and this button does not contact Google.";

export function SignInPage() {
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <>
      <Seo
        title={demoMeta.signIn.title}
        description={demoMeta.signIn.description}
      />
      <header className="max-w-xl">
        <h1>Sign in</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          A placeholder for later. There is no account, no password, and no
          Google connection.
        </p>
      </header>
      <Button
        type="button"
        className="mt-8"
        onClick={() => setNotice(comingSoon)}
      >
        Sign in with Google
      </Button>
      <p role="status" aria-live="polite" className="mt-4 max-w-xl text-sm text-warm">
        {notice ?? "Pressing the button only shows a note on this page."}
      </p>
    </>
  );
}
