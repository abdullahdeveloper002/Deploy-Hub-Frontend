import { Container, Skeleton } from "@/shared/components/ui/layout";

// Shown while a dashboard page loads its data. The sidebar stays visible
// (it's in the layout), so this only fills the page area. Shaped like the
// Overview page: title, the stat strip, project cards and the side column.
export default function DashboardLoading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <Container className="pt-6">
        <Skeleton className="h-8 w-40" />
      </Container>
      <Container className="flex flex-col gap-6 py-6">
        <Skeleton className="h-[8.25rem] rounded-lg" />
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_21.25rem] 2xl:grid-cols-[minmax(0,1fr)_23.75rem]">
          <div>
            <Skeleton className="mb-3 h-9 w-full max-w-sm" />
            <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18.75rem),1fr))] gap-3">
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-[9.375rem] rounded-lg" />
              ))}
            </div>
          </div>
          <Skeleton className="h-[23.75rem] rounded-lg" />
        </div>
      </Container>
    </div>
  );
}
