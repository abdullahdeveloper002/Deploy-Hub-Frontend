import { LessonSkeleton } from "@/modules/learn/components/Skeletons";
import { Container } from "@/shared/components/ui/layout";

// Shown while a course opens.
export default function CourseLoading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <Container className="py-6">
        <LessonSkeleton />
      </Container>
    </div>
  );
}
