"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Clock } from "lucide-react";
import { useEffect } from "react";
import CodeEditor from "@/modules/learn/components/CodeEditor";
import LessonBody from "@/modules/learn/components/LessonBody";
import Quiz from "@/modules/learn/components/Quiz";
import { findCourse, lessonHref, lessonKey, neighbours, runKind } from "@/modules/learn/data/courses";
import { setLessonDone, useLearnerId, useProgress, visitLesson } from "@/modules/learn/lib/progress";
import Badge from "@/shared/components/ui/badge";
import { Button, ButtonLink } from "@/shared/components/ui/button";

// One topic (inside CourseShell), read from top to bottom: the explanation,
// the code to try, then the quiz.
export default function LessonView({ courseId, lessonId }) {
  const router = useRouter();
  const userId = useLearnerId();
  const { done } = useProgress();
  const course = findCourse(courseId);
  const { index, lesson, section, previous, next } = neighbours(course, lessonId);
  const key = lessonKey(courseId, lessonId);
  const completed = Boolean(done[key]);

  useEffect(() => {
    visitLesson(userId, key);
  }, [userId, key]);

  function completeAndContinue() {
    setLessonDone(userId, key, true);
    router.push(next ? lessonHref(courseId, next.id) : "/dashboard");
  }

  return (
    <article className="flex min-w-0 flex-col gap-8">
      <header className="border-b border-border pb-5">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-fg-subtle">
          <span>
            <span className="hidden sm:inline">{section} · </span>
            Lesson {index + 1} of {course.lessons.length}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" />
            {lesson.minutes} min
          </span>
          {completed && (
            <Badge tone="success">
              <Check className="size-3" />
              Completed
            </Badge>
          )}
        </p>
        <h1 className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
          {lesson.title}
        </h1>
      </header>

      <LessonBody blocks={lesson.body} />

      {/* key: each lesson starts with its own code and fresh answers. */}
      <CodeEditor key={`code-${key}`} initialCode={lesson.code} kind={runKind(course, lesson)} stacked />

      <Quiz key={`quiz-${key}`} questions={lesson.quiz} />

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
        {previous ? (
          <Link
            href={lessonHref(courseId, previous.id)}
            className="min-w-0 rounded-(--radius-control) text-fg-muted hover:text-foreground"
          >
            <span className="block text-xs text-fg-subtle">Previous</span>
            <span className="block truncate text-sm font-medium">{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}

        <div className="ml-auto flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
          <p className="hidden text-right sm:block">
            <span className="block text-xs text-fg-subtle">{next ? "Up next" : "Last lesson"}</span>
            <span className="block text-sm font-medium text-fg-muted">{next ? next.title : course.name}</span>
          </p>
          {completed ? (
            <>
              <Button onClick={() => setLessonDone(userId, key, false)}>Mark as not done</Button>
              <ButtonLink variant="primary" href={next ? lessonHref(courseId, next.id) : "/dashboard"}>
                {next ? "Next lesson" : "Back to dashboard"}
              </ButtonLink>
            </>
          ) : (
            <Button variant="primary" onClick={completeAndContinue}>
              {next ? "Complete and continue" : "Complete lesson"}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
