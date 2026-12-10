// Grey placeholders in the shape of each page, shown while it loads.
import { Skeleton } from "@/shared/components/ui/layout";

const BOX = "rounded-lg border border-border bg-surface";

// The code editor: its toolbar, then the code and the result.
export function EditorSkeleton({ sideBySide = false }) {
  return (
    <div className={`overflow-hidden ${BOX}`}>
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <Skeleton className="h-5 w-28" />
        <div className="flex gap-2">
          <Skeleton className="h-7 w-16" />
          <Skeleton className="h-7 w-16" />
        </div>
      </div>
      <div className={`grid grid-cols-1 gap-4 p-4 ${sideBySide ? "xl:grid-cols-2" : ""}`}>
        <div className="flex flex-col gap-3">
          {["w-1/3", "w-1/2", "w-3/4", "w-2/3", "w-1/2", "w-1/4"].map((width, i) => (
            <Skeleton key={i} className={`h-3.5 ${width}`} />
          ))}
        </div>
        <Skeleton className="h-40 rounded-md" />
      </div>
    </div>
  );
}

// One topic: title, text and quiz on the left, the editor on the right.
export function LessonSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading the lesson" className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-4 border-b border-border pb-5">
        <div className="flex min-w-0 flex-col gap-3">
          <Skeleton className="h-4 w-48 max-w-full" />
          <Skeleton className="h-8 w-72 max-w-full" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="size-9" />
          <Skeleton className="size-9" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2 xl:gap-x-8">
        <div className="flex flex-col gap-3">
          {["w-full", "w-11/12", "w-4/5", "w-full", "w-2/3"].map((width, i) => (
            <Skeleton key={i} className={`h-4 ${width}`} />
          ))}
          <Skeleton className="mt-3 h-20 rounded-lg" />
        </div>
        <EditorSkeleton />
      </div>
    </div>
  );
}

// The whole course screen: topic list plus a lesson.
export function CourseSkeleton() {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
      <div className={`hidden w-60 shrink-0 flex-col gap-3 p-4 lg:flex ${BOX}`}>
        <div className="flex items-center gap-3">
          <Skeleton className="size-9" />
          <Skeleton className="h-4 w-24" />
        </div>
        <Skeleton className="h-1.5 w-full" />
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="flex items-center gap-2.5 pt-1">
            <Skeleton className="size-5 rounded-full" />
            <Skeleton className={`h-3.5 ${i % 3 ? "w-32" : "w-24"}`} />
          </div>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <LessonSkeleton />
      </div>
    </div>
  );
}
