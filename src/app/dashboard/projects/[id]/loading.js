import { Container, Skeleton } from "@/shared/components/ui/layout";

// Shown while a project page loads, in the same shape as the page: the name,
// the tabs, the live-site card and the build log.
export default function ProjectLoading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <div className="border-b border-border">
        <Container className="pb-5 pt-6">
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 shrink-0" />
            <Skeleton className="h-8 w-56 max-w-full" />
          </div>
        </Container>
        <Container className="flex gap-2 pb-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-9 w-28" />
          ))}
        </Container>
      </div>
      <Container className="flex flex-col gap-6 py-6">
        <Skeleton className="h-[11.25rem] rounded-lg" />
        <Skeleton className="h-[18.75rem] rounded-lg" />
      </Container>
    </div>
  );
}
