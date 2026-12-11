// Grey placeholders in the shape of each page, shown while it loads.
import { Skeleton } from "@/shared/components/ui/layout";
import { TEXT } from "@/modules/learn/lib/inset";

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

// One topic: title, text, then the editor.
export function LessonSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading the lesson" className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <div className={`flex flex-col gap-3 border-b border-border pb-5 ${TEXT}`}>
        <Skeleton className="h-4 w-48 max-w-full" />
        <Skeleton className="h-8 w-72 max-w-full" />
      </div>
      <div className={`flex flex-col gap-3 ${TEXT}`}>
        {["w-full", "w-11/12", "w-4/5", "w-full", "w-2/3"].map((width, i) => (
          <Skeleton key={i} className={`h-4 ${width}`} />
        ))}
        <Skeleton className="mt-3 h-20 rounded-lg" />
      </div>
      <EditorSkeleton />
    </div>
  );
}

