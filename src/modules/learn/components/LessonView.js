"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Clock } from "lucide-react";
import { useEffect } from "react";
import CodeEditor from "@/modules/learn/components/CodeEditor";
import Quiz from "@/modules/learn/components/Quiz";
import { lessonHref, lessonKey } from "@/modules/learn/data/paths";
import { setLessonDone, useProgress, visitLesson } from "@/modules/learn/lib/progress";
import Badge from "@/shared/components/ui/badge";
import { Button, ButtonLink } from "@/shared/components/ui/button";
import { TEXT } from "@/modules/learn/lib/inset";

// One topic (inside CourseShell), read from top to bottom: the explanation,
// the code to try, then the quiz. The page (a server component) looks the lesson
// up and draws its text, which arrives as `children`.
export default function LessonView({
  courseId,
  courseName,
  lessonId,
  title,
  minutes,
  section,
  index,
  total,
  previous,
  next,
  code,
  kind,
  questions,
  children,
}) {
  const router = useRouter();
  const { done } = useProgress();
  const key = lessonKey(courseId, lessonId);
  const completed = Boolean(done[key]);

  useEffect(() => {
    visitLesson(key);
  }, [key]);

  function completeAndContinue() {
    setLessonDone(key, true);
    router.push(next ? lessonHref(courseId, next.id) : "/dashboard");
  }

  return (
    <article className="flex min-w-0 flex-col gap-8">
      <header className={`border-b border-border pb-5 ${TEXT}`}>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-fg-subtle">
          <span>
            <span className="hidden sm:inline">{section} · </span>
            Lesson {index + 1} of {total}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" />
            {minutes} min
          </span>
          {completed && (
            <Badge tone="success">
              <Check className="size-3" />
              Completed
            </Badge>
          )}
        </p>
        <h1 className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
          {title}
        </h1>
      </header>

      {children}

      {/* key: each lesson starts with its own code and fresh answers. */}
      <CodeEditor key={`code-${key}`} initialCode={code} kind={kind} stacked />

      <Quiz key={`quiz-${key}`} questions={questions} />

      <div className={`flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5 ${TEXT}`}>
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
            <span className="block text-sm font-medium text-fg-muted">{next ? next.title : courseName}</span>
          </p>
          {completed ? (
            <>
              <Button onClick={() => setLessonDone(key, false)}>Mark as not done</Button>
              <ButtonLink variant="primary" href={next ? lessonHref(courseId, next.id) : "/dashboard"}>
                {next ? "Next lesson" : "Back to dashboard"}
              </ButtonLink>
            </>
          ) : (
            <Button variant="primary" onClick={completeAndContinue}>
              Continue
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
