import { EditorSkeleton } from "@/modules/learn/components/Skeletons";
import { Container, Skeleton } from "@/shared/components/ui/layout";

// Shown while the playground loads.
export default function PlaygroundLoading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <Container className="flex items-center justify-between gap-4 pt-6">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-9 w-44" />
      </Container>
      <Container className="py-6">
        <EditorSkeleton sideBySide />
      </Container>
    </div>
  );
}
