"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import { Button } from "@/shared/components/ui/button";
import Code from "@/shared/components/ui/code";

export default function Error({ error, retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <h2 className="text-2xl font-semibold">Something went wrong</h2>
      <p className="max-w-md text-sm text-fg-muted">
        We couldn&apos;t load this page. If you&apos;re running locally, make sure the backend is running
        (<Code>npm run dev</Code> in the <Code>backend</Code> folder).
      </p>
      <Button variant="primary" size="lg" onClick={() => retry()}>
        Try again
      </Button>
    </div>
  );
}
