import { Container, Skeleton } from "@/shared/components/ui/layout";

// Shown while the New project page loads your GitHub repositories, in the same
// shape as the page: the title, the repository list and the account card.
export default function NewProjectLoading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <Container className="pt-6 sm:pt-8">
        <Skeleton className="h-8 w-44" />
      </Container>
      <Container className="py-6">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18.75rem]">
          <div className="overflow-hidden rounded-lg border border-border bg-surface">
            <div className="flex min-h-[4.5rem] items-center justify-between gap-3 border-b border-border px-6 py-4">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="size-10" />
            </div>
            <div className="divide-y divide-border">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-4 px-6 py-4">
                  <Skeleton className="size-11 shrink-0" />
                  <div className="flex-1">
                    <Skeleton className="h-3.5 w-48 max-w-full" />
                    <Skeleton className="mt-2 h-3 w-32 max-w-full" />
                  </div>
                  <Skeleton className="h-9 w-24" />
                </div>
              ))}
            </div>
          </div>
          <Skeleton className="h-[11.25rem] rounded-lg" />
        </div>
      </Container>
    </div>
  );
}
