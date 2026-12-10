"use client";

import { useState } from "react";
import SettingsSection from "@/modules/account/components/SettingsSection";
import { resetProgress, useLearnerId, useProgress } from "@/modules/learn/lib/progress";
import { LESSON_COUNT } from "@/modules/learn/data/courses";
import { Button } from "@/shared/components/ui/button";
import ConfirmDialog from "@/shared/components/ui/dialog";

// Lesson progress lives in the browser, so it can be cleared from here.
export default function ProgressCard() {
  const userId = useLearnerId();
  const { ready, done } = useProgress();
  const [confirming, setConfirming] = useState(false);
  const count = Object.keys(done).length;

  return (
    <>
      <SettingsSection
        id="progress"
        title="Learning progress"
        description={
          ready ? `${count} of ${LESSON_COUNT} lessons completed. Saved in this browser.` : "Saved in this browser."
        }
        action={
          <Button variant="danger" size="sm" onClick={() => setConfirming(true)} disabled={count === 0}>
            Reset progress
          </Button>
        }
      />
      {/* Beside the card, not in it, so the card doesn't draw a line for it. */}
      <ConfirmDialog
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={() => {
          resetProgress(userId);
          setConfirming(false);
        }}
        title="Reset your progress?"
        description="Every lesson goes back to not completed, and your streak starts again."
        confirmLabel="Reset progress"
      />
    </>
  );
}
