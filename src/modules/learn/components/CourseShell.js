"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import ProgressBar from "@/modules/learn/components/ProgressBar";
import { findCourse, lessonHref, lessonKey } from "@/modules/learn/data/courses";
import { courseStats, useProgress } from "@/modules/learn/lib/progress";
import { Container, IconTile } from "@/shared/components/ui/layout";

// A course: its topics down the side, the open topic beside them. This frame
// stays put while you move between topics, so the list keeps its place.
export default function CourseShell({ courseId, children }) {
  const lessonId = useSelectedLayoutSegment();
  const { done } = useProgress();
  const course = findCourse(courseId);
  const stats = courseStats(course, done);
  const current = course.lessons.find((lesson) => lesson.id === lessonId);
  const navRef = useRef(null);
  const menuRef = useRef(null);

  // Long courses: keep the open topic in sight, without moving the page itself.
  useEffect(() => {
    const box = navRef.current;
    const link = box?.querySelector("[aria-current=page]");
    if (!link) return;
    const outer = box.getBoundingClientRect();
    const inner = link.getBoundingClientRect();
    if (inner.top < outer.top || inner.bottom > outer.bottom) box.scrollTop += inner.top - outer.top - outer.height / 2;
  }, [lessonId]);

  const topics = <Topics course={course} current={lessonId} done={done} />;

  return (
    <Container className="py-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        {/* Wide screens: the topics stay in view beside the lesson. */}
        <aside className="hidden lg:sticky lg:top-20 lg:flex lg:max-h-[calc(100dvh-6.5rem)] lg:w-60 lg:shrink-0 lg:flex-col lg:overflow-hidden lg:rounded-lg lg:border lg:border-border lg:bg-surface">
          <div className="border-b border-border p-4">
            <div className="flex items-center gap-3">
              <IconTile tone="brand">
                <CourseIcon id={course.id} />
              </IconTile>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">{course.name}</p>
                <p className="text-xs text-fg-subtle">
                  {stats.finished} of {stats.total} completed
                </p>
              </div>
            </div>
            <ProgressBar percent={stats.percent} label={`${stats.percent}% complete`} className="mt-3" />
          </div>
          <nav ref={navRef} aria-label={`${course.name} topics`} className="min-h-0 flex-1 overflow-y-auto p-2">
            {topics}
          </nav>
        </aside>

        {/* Narrow screens: the topics fold away. */}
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
          <div className="max-h-[60dvh] overflow-y-auto border-t border-border p-2">{topics}</div>
        </details>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </Container>
  );
}

// The numbered topics, under their headings.
function Topics({ course, current, done }) {
  return (
    <div className="flex flex-col gap-3">
      {course.sections.map((section) => (
        <div key={section.title}>
          <p className="px-2.5 pb-1 pt-1.5 text-[0.6875rem] font-medium uppercase tracking-wider text-fg-subtle">
            {section.title}
          </p>
          <ul className="flex flex-col gap-0.5">
            {section.lessons.map((lesson) => {
              const active = lesson.id === current;
              const finished = Boolean(done[lessonKey(course.id, lesson.id)]);
              return (
                <li key={lesson.id}>
                  <Link
                    href={lessonHref(course.id, lesson.id)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-2.5 rounded-(--radius-control) px-2.5 py-1.5 text-sm transition-colors focus-visible:-outline-offset-2 ${
                      active ? "bg-brand-soft font-medium text-brand-fg" : "text-fg-muted hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex size-5 shrink-0 items-center justify-center rounded-full border text-[0.6875rem] tabular-nums ${
                        finished
                          ? "border-brand bg-brand text-brand-contrast"
                          : active
                            ? "border-brand text-brand-fg"
                            : "border-border-strong text-fg-subtle"
                      }`}
                    >
                      {finished ? <Check className="size-3" /> : course.lessons.indexOf(lesson) + 1}
                    </span>
                    <span className="min-w-0">{lesson.title}</span>
                    {finished && <span className="sr-only">, completed</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
