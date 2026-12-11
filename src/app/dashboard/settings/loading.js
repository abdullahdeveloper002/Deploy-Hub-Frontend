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
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <Skeleton className="h-96 rounded-lg" />
          <div className="grid gap-6">
            <Skeleton className="h-60 rounded-lg" />
            <Skeleton className="h-20 rounded-lg" />
            <Skeleton className="h-20 rounded-lg" />
          </div>
        </div>
      </Container>
    </div>
  );
}
