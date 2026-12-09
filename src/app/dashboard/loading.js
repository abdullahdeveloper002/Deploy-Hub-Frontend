import { Container, Skeleton } from "@/shared/components/ui/layout";

// Shown while a dashboard page loads its data. The sidebar stays visible
// (it's in the layout), so this only fills the page area. Shaped like the
// Overview page: title, stat cards, project cards and the side column.
export default function DashboardLoading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <Container className="pt-6 sm:pt-8">
        <Skeleton className="h-8 w-40" />
      </Container>
      <Container className="flex flex-col gap-6 py-6">
        <div className="grid gap-3 md:grid-cols-3 md:gap-4">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-[7.75rem] rounded-lg" />
          ))}
        </div>
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_21.25rem] 2xl:grid-cols-[minmax(0,1fr)_23.75rem]">
          <div>
            <Skeleton className="mb-4 h-10 w-full max-w-sm" />
            <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18.75rem),1fr))] gap-4">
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
