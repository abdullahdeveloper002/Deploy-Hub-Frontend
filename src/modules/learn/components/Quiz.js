"use client";

import { Check, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import Rich from "@/modules/learn/components/Rich";
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { INSET } from "@/modules/learn/lib/inset";

// A few questions at the end of a lesson. Picking an option shows right or
// wrong at once, with a line of why.
export default function Quiz({ questions }) {
  const t = useTranslations("quiz");
  const [picked, setPicked] = useState({});
  const answered = Object.keys(picked).length;
  const right = questions.filter((q, i) => picked[i] === q.answer).length;

  return (
    <Card aria-label={t("label")}>
      <CardHeader
        className="max-sm:px-4"
        title={t("title")}
        description={
          answered === questions.length
            ? t("score", { right, total: questions.length })
            : t("questions", { count: questions.length })
        }
        action={
          answered > 0 && (
            <Button size="sm" onClick={() => setPicked({})}>
              {t("tryAgain")}
            </Button>
          )
        }
      />

      <ol className="divide-y divide-border">
        {questions.map((q, i) => {
          const choice = picked[i];
          const done = choice !== undefined;

          return (
            <li key={q.question} dir="auto" className={`py-5 ${INSET}`}>
              <p id={`question-${i}`} className="text-sm font-medium text-foreground">
                {i + 1}. <Rich text={q.question} />
              </p>
              <div role="group" aria-labelledby={`question-${i}`} className="mt-3 flex flex-col gap-2">
                {q.options.map((option, n) => {
                  const correct = done && n === q.answer;
                  const wrong = done && n === choice && n !== q.answer;
                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={done}
                      onClick={() => setPicked((all) => ({ ...all, [i]: n }))}
                      className={`group flex min-h-(--h-lg) w-full items-center gap-3 rounded-(--radius-control) border px-3 py-1.5 text-start text-sm transition-colors ${
                        correct
                          ? "border-success/40 bg-success/10 font-medium text-success"
                          : wrong
                            ? "border-danger/40 bg-danger/10 text-danger"
                            : done
                              ? "border-border text-fg-subtle"
                              : "border-border text-foreground hover:border-brand hover:bg-brand-soft"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`flex size-6 shrink-0 items-center justify-center rounded-md border text-xs font-medium ${
                          correct || wrong ? "border-current" : "border-border-strong text-fg-subtle"
                        }`}
                      >
                        {correct ? <Check className="size-3.5" /> : wrong ? <X className="size-3.5" /> : String.fromCharCode(65 + n)}
                      </span>
                      <span className="min-w-0 break-words">
                        <Rich text={option} plain />
                      </span>
                      {correct && <span className="sr-only">{t("correctAnswer")}</span>}
                      {wrong && <span className="sr-only">{t("wrongAnswer")}</span>}
                    </button>
                  );
                })}
              </div>
              {done && (
                <p role="status" className="mt-3 text-sm text-fg-muted">
                  {choice === q.answer ? t("correct") : t("notQuite")}{" "}
                  <Rich text={q.why} />
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
