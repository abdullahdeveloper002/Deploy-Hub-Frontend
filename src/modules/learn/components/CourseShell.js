"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";
import Topics from "@/modules/learn/components/Topics";
import { findCourse } from "@/modules/learn/data/courses";
import { useProgress } from "@/modules/learn/lib/progress";
import { Container } from "@/shared/components/ui/layout";

// A course: the open topic. On wide screens the list of topics is in the main
// sidebar, under the course; on narrow screens it folds away above the topic.
export default function CourseShell({ courseId, children }) {
  const lessonId = useSelectedLayoutSegment();
  const { done } = useProgress();
  const course = findCourse(courseId);
  const current = course.lessons.find((lesson) => lesson.id === lessonId);
  const menuRef = useRef(null);

  return (
    <Container className="py-6">
      {/* One reading column, centred on very wide screens. */}
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <details
          ref={menuRef}
          // Picking a topic closes the list.
          onClick={(event) => event.target.closest("a") && menuRef.current.removeAttribute("open")}
          className="group rounded-lg border border-border bg-surface lg:hidden"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-foreground [&::-webkit-details-marker]:hidden">
            <span className="min-w-0 truncate">
              {course.name} topics{current ? ` · ${current.title}` : ""}
            </span>
            <ChevronDown className="shrink-0 text-fg-subtle transition-transform group-open:rotate-180" />
          </summary>
          <div className="max-h-[60dvh] overflow-y-auto border-t border-border p-2">
            <Topics course={course} current={lessonId} done={done} />
          </div>
        </details>

        <div className="min-w-0">{children}</div>
      </div>
    </Container>
  );
}
