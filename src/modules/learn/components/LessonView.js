"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, ChevronDown, CircleCheck } from "lucide-react";
import { useEffect, useRef } from "react";
import CodeEditor from "@/modules/learn/components/CodeEditor";
import LessonBody from "@/modules/learn/components/LessonBody";
import Quiz from "@/modules/learn/components/Quiz";
import {
  courseHref,
  findCourse,
  lessonHref,
  lessonKey,
  neighbours,
  runKind,
} from "@/modules/learn/data/courses";
import { setLessonDone, useLearnerId, useProgress, visitLesson } from "@/modules/learn/lib/progress";
import Badge from "@/shared/components/ui/badge";
import { Button, ButtonLink } from "@/shared/components/ui/button";
import { Container } from "@/shared/components/ui/layout";

// One lesson: the course's contents down the side, then the text, the code to
// try, a quiz, and the way on.
export default function LessonView({ courseId, lessonId }) {
  const router = useRouter();
  const userId = useLearnerId();
  const { done } = useProgress();
  const course = findCourse(courseId);
  const { index, lesson, previous, next } = neighbours(course, lessonId);
  const key = lessonKey(courseId, lessonId);
  const completed = Boolean(done[key]);

  useEffect(() => {
    visitLesson(userId, key);
  }, [userId, key]);

  function completeAndContinue() {
    setLessonDone(userId, key, true);
    router.push(next ? lessonHref(courseId, next.id) : courseHref(courseId));
  }

  const contents = <Contents course={course} current={lessonId} done={done} />;

  return (
    <Container className="py-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        {/* Wide screens: the contents stay in view beside the lesson. */}
        <nav
          aria-label={`${course.name} lessons`}
          className="hidden lg:sticky lg:top-20 lg:block lg:max-h-[calc(100dvh-6.5rem)] lg:w-52 lg:shrink-0 lg:overflow-y-auto"
        >
          <Link
            href={courseHref(courseId)}
            className="block rounded-sm px-3 pb-2 text-[0.6875rem] font-medium uppercase tracking-wider text-fg-subtle hover:text-foreground"
          >
            {course.name} course
          </Link>
          {contents}
        </nav>

        <article className="flex min-w-0 flex-1 flex-col gap-6">
          {/* Narrow screens: the contents fold away. */}
          <ContentsMenu label={`Lesson ${index + 1} of ${course.lessons.length}`}>{contents}</ContentsMenu>

          <header className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-2 text-sm text-fg-subtle">
                {course.name} · Lesson {index + 1} of {course.lessons.length} · {lesson.minutes} min
                {completed && (
                  <Badge tone="success">
                    <Check className="size-3" />
                    Completed
                  </Badge>
                )}
              </p>
              <h1 className="mt-1 text-2xl font-semibold leading-tight tracking-tight text-foreground">
                {lesson.title}
              </h1>
            </div>
            <div className="flex gap-2">
              {previous && (
                <ButtonLink size="sm" href={lessonHref(courseId, previous.id)}>
                  <ArrowLeft />
                  Previous
                </ButtonLink>
              )}
              {next && (
                <ButtonLink size="sm" href={lessonHref(courseId, next.id)}>
                  Next
                  <ArrowRight />
                </ButtonLink>
              )}
            </div>
          </header>

          <LessonBody blocks={lesson.body} />
          {/* key: each lesson starts with its own code and fresh answers. */}
          <CodeEditor key={`code-${key}`} initialCode={lesson.code} kind={runKind(course, lesson)} />
          <Quiz key={`quiz-${key}`} questions={lesson.quiz} />

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface px-6 py-4">
            <p className="text-sm text-fg-muted">
              {next ? `Next: ${next.title}` : `That's the last ${course.name} lesson.`}
            </p>
            <div className="flex flex-wrap gap-2">
              {completed ? (
                <>
                  <Button size="sm" onClick={() => setLessonDone(userId, key, false)}>
                    Mark as not done
                  </Button>
                  <ButtonLink size="sm" variant="primary" href={next ? lessonHref(courseId, next.id) : courseHref(courseId)}>
                    {next ? "Next lesson" : "Back to course"}
                    <ArrowRight />
                  </ButtonLink>
                </>
              ) : (
                <Button size="sm" variant="primary" onClick={completeAndContinue}>
                  <Check />
                  {next ? "Complete and continue" : "Complete lesson"}
                </Button>
              )}
            </div>
          </div>
        </article>
      </div>
    </Container>
  );
}

function Contents({ course, current, done }) {
  return (
    <ol className="flex flex-col gap-0.5">
      {course.lessons.map((lesson, i) => {
        const active = lesson.id === current;
        const finished = Boolean(done[lessonKey(course.id, lesson.id)]);
        return (
          <li key={lesson.id}>
            <Link
              href={lessonHref(course.id, lesson.id)}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-2.5 rounded-(--radius-control) px-3 py-1.5 text-sm transition-colors ${
                active ? "bg-brand-soft font-medium text-brand-fg" : "text-fg-muted hover:bg-accent hover:text-foreground"
              }`}
            >
              {finished ? (
                <CircleCheck className="shrink-0 text-success" />
              ) : (
                <span aria-hidden="true" className="w-4 shrink-0 text-center text-xs tabular-nums text-fg-subtle">
                  {i + 1}
                </span>
              )}
              <span className="min-w-0">{lesson.title}</span>
              {finished && <span className="sr-only">, completed</span>}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

function ContentsMenu({ label, children }) {
  const ref = useRef(null);
  return (
    <details
      ref={ref}
      // Picking a lesson closes the list.
      onClick={(event) => event.target.closest("a") && ref.current.removeAttribute("open")}
      className="group rounded-lg border border-border bg-surface lg:hidden"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-foreground [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown className="text-fg-subtle transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-border p-2">{children}</div>
    </details>
  );
}
