"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCatalog } from "@/modules/learn/components/CatalogProvider";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import { useProgress } from "@/modules/learn/lib/progress";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { Container, PageHeader } from "@/shared/components/ui/layout";

// All the challenges, a card per course, with the ones you solved ticked.
export default function ChallengeList({ challenges }) {
  const t = useTranslations("challenges");
  const { courses } = useCatalog();
  const { challenges: solved, ready } = useProgress();

  return (
    <>
      <PageHeader title={t("title")} />
      <Container className="flex flex-col gap-6 py-6">
        <p className="max-w-2xl text-sm text-fg-muted">{t("intro")}</p>
        <div className="grid items-start gap-6 lg:grid-cols-2">
          {courses
            .filter((course) => challenges.some((item) => item.course === course.id))
            .map((course) => {
              const list = challenges.filter((item) => item.course === course.id);
              const count = list.filter((item) => solved[item.id]).length;
              return (
                <Card key={course.id} aria-label={course.name}>
                  <CardHeader
                    title={
                      <span className="flex items-center gap-2.5">
                        <span className="text-brand-fg [&_svg]:size-[1.125rem]">
                          <CourseIcon id={course.id} />
                        </span>
                        {course.name}
                      </span>
                    }
                    description={ready ? t("count", { done: count, total: list.length }) : undefined}
                  />
                  <ul className="divide-y divide-border">
                    {list.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={`/dashboard/challenges/${item.id}`}
                          className="flex items-center gap-3 px-6 py-3 text-sm transition-colors hover:bg-muted focus-visible:-outline-offset-2"
                        >
                          <span
                            aria-hidden="true"
                            className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${
                              solved[item.id] ? "border-brand bg-brand text-brand-contrast" : "border-border-strong"
                            }`}
                          >
                            {solved[item.id] && <Check className="size-3" />}
                          </span>
                          <span className="min-w-0 flex-1 truncate font-medium text-foreground">{item.title}</span>
                          {solved[item.id] && <span className="text-xs text-brand-fg">{t("solved")}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
        </div>
      </Container>
    </>
  );
}
