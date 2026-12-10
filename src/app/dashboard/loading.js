import { Container, Skeleton } from "@/shared/components/ui/layout";

// Shown while a dashboard page loads. The sidebar stays visible (it's in the
// layout), so this only fills the page area.
export default function DashboardLoading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <Container className="pt-6">
        <Skeleton className="h-8 w-48" />
      </Container>
      <Container className="flex flex-col gap-6 py-6">
        <Skeleton className="h-[8.25rem] rounded-lg" />
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))] gap-3">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-40 rounded-lg" />
          ))}
        </div>
      </Container>
    </div>
  );
}
