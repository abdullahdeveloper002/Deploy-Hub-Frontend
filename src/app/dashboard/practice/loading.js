import { Container, Skeleton } from "@/shared/components/ui/layout";

// Shown while the page loads, in the same shape (without this, the Overview
// placeholder from app/dashboard/loading.js would show).
export default function PageLoading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <Container className="pt-6">
        <Skeleton className="h-8 w-40" />
      </Container>
      <Container className="grid gap-4 py-6">
        <Skeleton className="h-28 rounded-lg" />
        <Skeleton className="h-28 rounded-lg" />
      </Container>
    </div>
  );
}
