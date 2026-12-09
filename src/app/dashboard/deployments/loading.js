import { Container, Skeleton } from "@/shared/components/ui/layout";

// Shown while the Deployments page loads, in the same shape as the page: the
// title, the filter row and a list of rows.
export default function DeploymentsLoading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <Container className="pt-6 sm:pt-8">
        <Skeleton className="h-8 w-44" />
      </Container>
      <Container className="py-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Skeleton className="h-10 w-full max-w-md" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-10 w-64 max-w-full" />
            <Skeleton className="h-10 w-24" />
          </div>
        </div>
        <div className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-4 px-5 py-4">
              <Skeleton className="size-10 shrink-0" />
              <div className="flex-1">
                <Skeleton className="h-4 w-48 max-w-full" />
                <Skeleton className="mt-2 h-3 w-72 max-w-full" />
              </div>
              <Skeleton className="hidden h-6 w-20 sm:block" />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
