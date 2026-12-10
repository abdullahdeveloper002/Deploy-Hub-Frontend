import { Container, Skeleton } from "@/shared/components/ui/layout";

// Shown while a course or lesson page loads.
export default function CourseLoading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <Container className="flex flex-col gap-6 py-6">
        <Skeleton className="h-8 w-56 max-w-full" />
        <Skeleton className="h-40 rounded-lg" />
        <Skeleton className="h-80 rounded-lg" />
      </Container>
    </div>
  );
}
