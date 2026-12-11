import { ButtonLink } from "@/shared/components/ui/button";

// What a wrong address shows (see app/not-found.js and app/dashboard/not-found.js).
export default function NotFoundMessage() {
  return (
    <div className="flex flex-col items-center text-center">
      {/* "404", with the dot of the logo as its zero. */}
      <p aria-hidden="true" className="flex items-center gap-2 font-heading text-7xl font-bold leading-none text-foreground sm:text-8xl">
        4
        <span className="flex size-[0.8em] items-center justify-center rounded-full bg-brand-soft">
          <span className="size-[0.34em] rounded-full bg-brand" />
        </span>
        4
      </p>

      <h1 className="mt-5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-fg-muted">The link may be wrong, or the page has moved.</p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <ButtonLink variant="primary" size="lg" href="/dashboard">
          Go to the dashboard
        </ButtonLink>
        <ButtonLink size="lg" href="/dashboard/playground">
          Open playground
        </ButtonLink>
      </div>
    </div>
  );
}
