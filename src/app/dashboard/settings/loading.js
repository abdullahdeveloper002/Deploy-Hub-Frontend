import { Container, Skeleton } from "@/shared/components/ui/layout";

// Shown while Settings loads, in the same shape as the page (without this,
// the Overview placeholder from app/dashboard/loading.js would show).
export default function SettingsLoading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <Container className="pt-6">
        <Skeleton className="h-8 w-32" />
      </Container>
      <Container className="py-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
          <Skeleton className="h-9 w-full lg:h-29 lg:w-52 lg:shrink-0" />
          <div className="flex min-w-0 flex-1 flex-col gap-6">
            <Skeleton className="h-96 rounded-lg" />
            <Skeleton className="h-18 rounded-lg" />
            <Skeleton className="h-32 rounded-lg" />
          </div>
        </div>
      </Container>
    </div>
  );
}
