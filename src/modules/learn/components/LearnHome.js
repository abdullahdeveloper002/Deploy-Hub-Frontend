"use client";

import Link from "next/link";
import { ArrowRight, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { saveLayout } from "@/modules/dashboard/lib/layout";
import StatCard, { StatGrid } from "@/modules/dashboard/components/StatCard";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import LessonSearch from "@/modules/learn/components/LessonSearch";
import ProgressBar from "@/modules/learn/components/ProgressBar";
import { useCatalog } from "@/modules/learn/components/CatalogProvider";
import { courseStats, resumeHref, streak, useProgress } from "@/modules/learn/lib/progress";
import { Container, IconTile, PageHeader } from "@/shared/components/ui/layout";
import SegmentedControl from "@/shared/components/ui/segmented";

const LAYOUTS = [
  { value: "cards", label: "Cards", icon: <LayoutGrid />, iconOnly: true },
  { value: "list", label: "List", icon: <List />, iconOnly: true },
];

// The dashboard: your numbers and the courses, as cards or as a list. Where to
// carry on is behind the bell in the header.
export default function LearnHome({ initialLayout = "cards" }) {
  const { courses, lessonCount } = useCatalog();
  const progress = useProgress();
  const [layout, setLayout] = useState(initialLayout);

  const stats = courses.map((course) => ({
    course,
    href: resumeHref(course, progress),
    ...courseStats(course, progress.done),
  }));
  const finished = stats.reduce((total, item) => total + item.finished, 0);
  const started = stats.filter((item) => item.finished > 0).length;
  const days = streak(progress.days);
  const value = (n) => (progress.ready ? n : "–");

  function changeLayout(next) {
    setLayout(next);
    saveLayout(next);
  }

  return (
    <>
      <PageHeader title="Welcome" />

      <Container className="flex flex-col gap-6 py-6">
        <StatGrid>
          <StatCard
            label="Lessons completed"
            value={value(finished)}
            bar={<ProgressBar percent={(finished / lessonCount) * 100} label={`${finished} of ${lessonCount} lessons completed`} />}
            hint={`of ${lessonCount} lessons`}
          />
          <StatCard
            label="Courses started"
            value={value(started)}
            bar={<ProgressBar percent={(started / courses.length) * 100} label={`${started} of ${courses.length} courses started`} />}
            hint={`of ${courses.length} courses`}
          />
          <StatCard
            label="Day streak"
            value={value(days)}
            // A week fills the bar.
            bar={<ProgressBar percent={(Math.min(days, 7) / 7) * 100} label={`${days} days in a row`} />}
            hint={days ? "Come back tomorrow to keep it" : "Open a lesson to start one"}
          />
        </StatGrid>

        <section aria-labelledby="courses-title" className="@container">
          {/* `relative`: on phones the search results are as wide as this row. */}
          <div className="relative mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 id="courses-title" className="text-base font-semibold text-foreground">
              Courses
            </h2>
            {/* Too narrow for all three: these two move to their own line. */}
            <div className="flex min-w-64 flex-1 items-center justify-end gap-2">
              <LessonSearch />
              <SegmentedControl label="Course layout" options={LAYOUTS} value={layout} onChange={changeLayout} />
            </div>
          </div>

          {layout === "list" ? <CourseList items={stats} /> : <CourseCards items={stats} />}
        </section>
      </Container>
    </>
  );
}

// "Start", "Continue" or "Review", with the arrow that nudges on hover.
function CourseAction({ done, total }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-brand-fg">
      {done === 0 ? "Start" : done === total ? "Review" : "Continue"}
      <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
    </span>
  );
}

function CourseCards({ items }) {
  return (
    // The number of columns follows the room this list has (not the window, the
    // sidebar takes some). 1, 2 or 3 across, and all six on a very wide screen.
    <ul className="grid grid-cols-1 gap-3 @xl:grid-cols-2 @4xl:grid-cols-3 @min-[108rem]:grid-cols-6">
      {items.map(({ course, href, finished, total, percent }) => (
        <li key={course.id}>
          <Link
            href={href}
            className="group flex h-full flex-col gap-4 rounded-lg border border-border bg-surface p-5 transition-colors hover:border-brand"
          >
            <span className="flex items-center gap-3">
              <IconTile size="md">
                <CourseIcon id={course.id} />
              </IconTile>
              <span className="min-w-0">
                <span className="block text-base font-semibold text-foreground">{course.name}</span>
                <span className="block text-sm text-fg-muted">{course.tagline}</span>
              </span>
            </span>
            <ProgressBar percent={percent} label={`${percent}% complete`} className="mt-auto" />
            <span className="flex items-center justify-between text-xs text-fg-subtle">
              <span>
                {finished} of {total} lessons
              </span>
              <CourseAction done={finished} total={total} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

// One course per row. The progress column needs room, so phones leave it out.
function CourseList({ items }) {
  return (
    <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
      {items.map(({ course, href, finished, total, percent }) => (
        <li key={course.id}>
          <Link
            href={href}
            className="group flex items-center gap-3 px-5 py-4 transition-colors hover:bg-muted focus-visible:-outline-offset-2"
          >
            <IconTile size="md">
              <CourseIcon id={course.id} />
            </IconTile>
            <span className="min-w-0 flex-1">
              <span className="block text-base font-semibold text-foreground">{course.name}</span>
              <span className="block text-sm text-fg-muted">{course.tagline}</span>
            </span>
            <div className="hidden w-56 shrink-0 flex-col gap-1.5 text-xs text-fg-subtle md:flex">
              <ProgressBar percent={percent} label={`${percent}% complete`} />
              <span>
                {finished} of {total} lessons
              </span>
            </div>
            <span className="flex w-20 shrink-0 justify-end">
              <CourseAction done={finished} total={total} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
