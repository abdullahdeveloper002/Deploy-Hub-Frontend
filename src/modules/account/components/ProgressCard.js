"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import SettingsSection from "@/modules/account/components/SettingsSection";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import ProgressBar from "@/modules/learn/components/ProgressBar";
import { useCatalog } from "@/modules/learn/components/CatalogProvider";
import { courseStats, resetProgress, resumeHref, useProgress } from "@/modules/learn/lib/progress";
import { Button } from "@/shared/components/ui/button";
import { CardFooter } from "@/shared/components/ui/card";
import ConfirmDialog from "@/shared/components/ui/dialog";
import { IconTile } from "@/shared/components/ui/layout";

// Lesson progress, course by course. It lives in the browser, so it can be
// cleared from here.
export default function ProgressCard() {
  const { courses, lessonCount } = useCatalog();
  const progress = useProgress();
  const [confirming, setConfirming] = useState(false);
  const count = Object.keys(progress.done).length;
  const percent = Math.round((count / lessonCount) * 100);

  return (
    <>
      <SettingsSection
        id="progress"
        title="Learning progress"
        description={progress.ready ? `${count} of ${lessonCount} lessons completed` : `${lessonCount} lessons`}
        action={
          <p className="text-2xl font-semibold tabular-nums text-foreground">{progress.ready ? `${percent}%` : "–"}</p>
        }
      >
        <ul className="divide-y divide-border">
          {courses.map((course) => {
            const stats = courseStats(course, progress.done);
            return (
              <li key={course.id}>
                <Link
                  href={resumeHref(course, progress)}
                  className="group flex items-center gap-4 px-6 py-4 transition-colors hover:bg-muted/60 focus-visible:-outline-offset-2"
                >
                  <IconTile size="md">
                    <CourseIcon id={course.id} />
                  </IconTile>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="truncate text-sm font-medium text-foreground">{course.name}</span>
                      <span className="shrink-0 text-xs tabular-nums text-fg-subtle">
                        {progress.ready ? stats.finished : "–"} of {stats.total}
                      </span>
                    </span>
                    <ProgressBar percent={stats.percent} label={`${stats.percent}% complete`} className="mt-2" />
                  </span>
                  <ChevronRight className="shrink-0 text-fg-subtle transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            );
          })}
        </ul>
        <CardFooter>
          <p>Saved in this browser.</p>
          <Button variant="danger" size="sm" onClick={() => setConfirming(true)} disabled={count === 0}>
            Reset progress
          </Button>
        </CardFooter>
      </SettingsSection>
      {/* Beside the card, not in it, so the card doesn't draw a line for it. */}
      <ConfirmDialog
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={() => {
          resetProgress();
          setConfirming(false);
        }}
        title="Reset your progress?"
        description="Every lesson goes back to not completed, and your streak starts again."
        confirmLabel="Reset progress"
      />
    </>
  );
}
