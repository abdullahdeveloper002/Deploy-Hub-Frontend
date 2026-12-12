"use client";

import Link from "next/link";
import { ArrowLeft, Check, Lightbulb } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import CodeEditor from "@/modules/learn/components/CodeEditor";
import { useCatalog } from "@/modules/learn/components/CatalogProvider";
import Rich from "@/modules/learn/components/Rich";
import { checkChallenge } from "@/modules/learn/lib/challenge";
import { solveChallenge, useProgress } from "@/modules/learn/lib/progress";
import Badge from "@/shared/components/ui/badge";
import { Button, ButtonLink } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { Container, PageHeader } from "@/shared/components/ui/layout";

// One challenge: the task, an editor, and a Check button that runs the hidden
// tests. Solving it is saved with the rest of your progress.
export default function ChallengeView({ challenge, next }) {
  const t = useTranslations("challenges");
  const { courses } = useCatalog();
  const { challenges: solved } = useProgress();
  const [code, setCode] = useState(challenge.starter);
  const [state, setState] = useState({ status: "idle" }); // idle | checking | passed | failed
  const [hint, setHint] = useState(false);
  const [answer, setAnswer] = useState(false);
  const course = courses.find((item) => item.id === challenge.course);
  const prints = challenge.kind === "js" || challenge.kind === "py";

  async function check() {
    setState({ status: "checking" });
    const result = await checkChallenge(challenge, code);
    if (result.ok) solveChallenge(challenge.id);
    setState({ status: result.ok ? "passed" : "failed", got: result.got });
  }

  return (
    <>
      <PageHeader
        title={challenge.title}
        actions={
          <Link href="/dashboard/challenges" className="inline-flex items-center gap-1.5 text-sm text-fg-muted hover:text-foreground">
            <ArrowLeft className="size-4 rtl:rotate-180" />
            {t("all")}
          </Link>
        }
      />
      <Container className="flex flex-col gap-6 py-6">
        <Card aria-label={t("task")}>
          <CardHeader
            title={t("task")}
            action={
              <span className="flex items-center gap-2">
                {course && <Badge>{course.name}</Badge>}
                {solved[challenge.id] && (
                  <Badge tone="brand">
                    <Check className="size-3" />
                    {t("solved")}
                  </Badge>
                )}
              </span>
            }
          />
          <p dir="ltr" className="px-6 py-4 text-sm leading-6 text-foreground max-sm:px-4">
            <Rich text={challenge.task} />
          </p>
        </Card>

        {/* A new challenge starts with its own starter code. */}
        <CodeEditor key={challenge.id} initialCode={challenge.starter} kind={challenge.kind} onChange={setCode} stacked title={t("task")} />

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" onClick={check} disabled={state.status === "checking"}>
            <Check />
            {state.status === "checking" ? t("checking") : t("check")}
          </Button>
          <Button onClick={() => setHint((value) => !value)} aria-expanded={hint}>
            <Lightbulb />
            {t("showHint")}
          </Button>
          <Button onClick={() => setAnswer((value) => !value)} aria-expanded={answer}>
            {answer ? t("hideSolution") : t("showSolution")}
          </Button>
        </div>

        {hint && (
          <p dir="ltr" className="rounded-lg border border-border bg-muted/50 px-4 py-3 text-sm text-fg-muted">
            <span className="font-medium text-foreground">{t("hint")}: </span>
            <Rich text={challenge.hint} />
          </p>
        )}

        <div role="status" aria-live="polite">
          {state.status === "passed" && (
            <div className="flex flex-wrap items-center gap-4 rounded-lg border border-brand/40 bg-brand-soft px-4 py-3 text-sm font-medium text-brand-fg">
              <span className="inline-flex items-center gap-2">
                <Check className="size-4" />
                {t("passed")}
              </span>
              {next && (
                <ButtonLink variant="primary" size="sm" href={`/dashboard/challenges/${next.id}`}>
                  {t("next")}
                </ButtonLink>
              )}
            </div>
          )}
          {state.status === "failed" && (
            <div className="rounded-lg border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
              <p className="font-medium">{t("failed")}</p>
              {prints && (
                <div dir="ltr" className="mt-3 grid gap-3 font-mono text-xs text-foreground sm:grid-cols-2">
                  <div>
                    <p className="mb-1 font-sans text-fg-muted">{t("printed")}</p>
                    <pre className="whitespace-pre-wrap rounded-md bg-surface px-3 py-2">{state.got || t("nothing")}</pre>
                  </div>
                  <div>
                    <p className="mb-1 font-sans text-fg-muted">{t("expected")}</p>
                    <pre className="whitespace-pre-wrap rounded-md bg-surface px-3 py-2">{challenge.expect}</pre>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {answer && (
          <Card aria-label={t("solution")}>
            <CardHeader title={t("solution")} />
            <div dir="ltr" className="px-6 py-4 max-sm:px-4">
              <pre className="overflow-x-auto rounded-md bg-muted/50 p-4 font-mono text-[0.8125rem] leading-6 text-foreground">{challenge.solution}</pre>
            </div>
          </Card>
        )}
      </Container>
    </>
  );
}
