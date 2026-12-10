"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Clock } from "lucide-react";
import { useEffect } from "react";
import CodeEditor from "@/modules/learn/components/CodeEditor";
import LessonBody from "@/modules/learn/components/LessonBody";
import Quiz from "@/modules/learn/components/Quiz";
import { findCourse, lessonHref, lessonKey, neighbours, runKind } from "@/modules/learn/data/courses";
import { setLessonDone, useLearnerId, useProgress, visitLesson } from "@/modules/learn/lib/progress";
import Badge from "@/shared/components/ui/badge";
import { Button, ButtonLink } from "@/shared/components/ui/button";

// One topic, beside the course's topic list (CourseShell). When there is room,
// reading (text and quiz) is on the left and the code stays in view on the
// right; otherwise they stack as text, code, quiz.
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
    <article className="@container flex min-w-0 flex-col gap-6">
      <header className="flex items-end justify-between gap-4 border-b border-border pb-5">
        <div className="min-w-0">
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
        </div>
        <div className="flex shrink-0 gap-2">
          <Step courseId={courseId} lesson={previous} label="Previous lesson" icon={<ArrowLeft />} />
          <Step courseId={courseId} lesson={next} label="Next lesson" icon={<ArrowRight />} />
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 @5xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] @5xl:grid-rows-[auto_1fr] @5xl:gap-x-8">
        <div className="min-w-0">
          <LessonBody blocks={lesson.body} />
        </div>

        <div className="min-w-0 @5xl:col-start-2 @5xl:row-span-2 @5xl:row-start-1">
          {/* Beside the text the code box is limited by the window's height, so the result stays on screen. */}
          <div className="@5xl:[--code-max:max(12rem,calc(100dvh-30rem))] @5xl:[@media(min-height:640px)]:sticky @5xl:[@media(min-height:640px)]:top-20">
            {/* key: each lesson starts with its own code and fresh answers. */}
            <CodeEditor key={`code-${key}`} initialCode={lesson.code} kind={runKind(course, lesson)} />
          </div>
        </div>

        <div className="min-w-0 @5xl:col-start-1">
          <Quiz key={`quiz-${key}`} questions={lesson.quiz} />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
        {previous ? (
          <Link
            href={lessonHref(courseId, previous.id)}
            className="group flex min-w-0 items-center gap-3 rounded-(--radius-control) text-fg-muted hover:text-foreground"
          >
            <ArrowLeft className="transition-transform group-hover:-translate-x-0.5" />
            <span className="min-w-0">
              <span className="block text-xs text-fg-subtle">Previous</span>
              <span className="block truncate text-sm font-medium">{previous.title}</span>
            </span>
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
                <ArrowRight />
              </ButtonLink>
            </>
          ) : (
            <Button variant="primary" onClick={completeAndContinue}>
              <Check />
              {next ? "Complete and continue" : "Complete lesson"}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

// The arrow buttons beside the title. At either end of a course the button
// stays, switched off, so the other one doesn't jump around.
function Step({ courseId, lesson, label, icon }) {
  if (!lesson) {
    return (
      <Button size="icon" disabled aria-label={label}>
        {icon}
      </Button>
    );
  }
  return (
    <ButtonLink size="icon" href={lessonHref(courseId, lesson.id)} aria-label={label} title={`${label}: ${lesson.title}`}>
      {icon}
    </ButtonLink>
  );
}
