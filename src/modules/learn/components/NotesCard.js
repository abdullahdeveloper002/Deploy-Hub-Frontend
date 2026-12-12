"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { MAX_NOTE, setNote, useProgress } from "@/modules/learn/lib/progress";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { INSET } from "@/modules/learn/lib/inset";

// Your own note for one lesson. It saves as you type, with the rest of your progress.
export default function NotesCard({ lessonKey }) {
  const t = useTranslations("saved");
  const { notes, ready } = useProgress();
  // The box keeps its own text while you type; the saved note fills it once it is known.
  const [text, setText] = useState(null);
  const value = text ?? notes[lessonKey] ?? "";

  return (
    <Card aria-label={t("notesTitle")}>
      <CardHeader className="max-sm:px-4" title={t("notesTitle")} description={t("notesHelp")} />
      <div className={`py-4 ${INSET}`}>
        <textarea
          dir="auto"
          value={value}
          disabled={!ready}
          maxLength={MAX_NOTE}
          rows={4}
          placeholder={t("notesPlaceholder")}
          aria-label={t("notesTitle")}
          onChange={(event) => {
            setText(event.target.value);
            setNote(lessonKey, event.target.value);
          }}
          className="min-h-24 w-full resize-none rounded-(--radius-control) border border-border bg-surface px-3 py-2 text-sm text-foreground placeholder:text-fg-faint focus:border-brand focus:outline-none"
        />
      </div>
    </Card>
  );
}
