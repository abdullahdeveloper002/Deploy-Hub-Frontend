"use client";

import Link from "next/link";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import ProgressBar from "@/modules/learn/components/ProgressBar";
import { findCourse, lessonHref, lessonKey } from "@/modules/learn/data/courses";
import { courseStats, nextLesson, useProgress } from "@/modules/learn/lib/progress";
import { ButtonLink } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { Container, PageHeader } from "@/shared/components/ui/layout";

// A course: how far you are, and every lesson in order.
export default function CourseView({ courseId }) {
  const progress = useProgress();
  const course = findCourse(courseId);
  const { finished, total, percent } = courseStats(course, progress.done);
  const next = nextLesson(progress, course);
  const target = next?.lesson ?? course.lessons[0];

  return (
    <>
      <PageHeader
        title={course.name}
        description={course.description}
        actions={
          <ButtonLink variant="primary" href={lessonHref(course.id, target.id)}>
            {finished === 0 ? "Start course" : next ? "Continue" : "Read again"}
            <ArrowRight />
          </ButtonLink>
        }
      />

      <Container className="flex flex-col gap-6 py-6">
        <Card aria-labelledby="lessons-title">
          <CardHeader
            id="lessons-title"
            title="Lessons"
            description={`${finished} of ${total} completed`}
            action={<ProgressBar percent={percent} label={`${percent}% complete`} className="w-32 sm:w-48" />}
          />
          <ol className="divide-y divide-border">
            {course.lessons.map((lesson, i) => {
              const done = Boolean(progress.done[lessonKey(course.id, lesson.id)]);
              return (
                <li key={lesson.id}>
                  <Link
                    href={lessonHref(course.id, lesson.id)}
                    className="group flex items-center gap-4 px-6 py-3.5 transition-colors hover:bg-muted/50"
                  >
                    <span
                      aria-hidden="true"
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums ${
                        done ? "bg-success/10 text-success" : "bg-muted text-fg-muted"
                      }`}
                    >
                      {done ? <Check className="size-4" /> : i + 1}
                    </span>
                    <span className="min-w-0 flex-1 text-sm font-medium text-foreground">
                      {lesson.title}
                      {done && <span className="sr-only">, completed</span>}
                    </span>
                    <span className="shrink-0 text-xs text-fg-subtle">{lesson.minutes} min</span>
                    <ChevronRight className="shrink-0 text-fg-faint transition-colors group-hover:text-brand-fg" />
                  </Link>
                </li>
              );
            })}
          </ol>
        </Card>
      </Container>
    </>
  );
}
