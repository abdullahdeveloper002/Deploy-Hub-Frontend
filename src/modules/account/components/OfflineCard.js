"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import SettingsSection from "@/modules/account/components/SettingsSection";
import { useCatalog } from "@/modules/learn/components/CatalogProvider";
import { canSave, countSaved, removeLessons, saveLessons, useSaveJob } from "@/modules/offline/lib/offline";
import { Button } from "@/shared/components/ui/button";

export default function OfflineCard() {
  const t = useTranslations("settings.offline");
  const { courses, lessonCount } = useCatalog();
  const job = useSaveJob();
  const saving = Boolean(job && !job.failed);
  // null until the browser has been asked; false if it can't save at all.
  const [saved, setSaved] = useState(null);

  // Counted on opening, and again when a download ends.
  useEffect(() => {
    let current = true;
    const count = async () => (canSave() ? countSaved(courses) : false);
    count().then((value) => current && setSaved(value));
    return () => {
      current = false;
    };
  }, [courses, saving]);

  async function remove() {
    await removeLessons();
    setSaved(0);
  }

  let text = t("idle");
  if (saving) text = t("saving", { done: job.done, total: job.total });
  else if (job?.failed) text = t("failed");
  else if (saved === false) text = t("unsupported");
  else if (saved === lessonCount) text = t("all");
  else if (saved > 0) text = t("some", { saved, total: lessonCount });

  const ready = !saving && typeof saved === "number";

  return (
    <SettingsSection
      id="offline"
      title={t("title")}
      description={text}
      action={
        ready && (
          <div className="flex gap-2">
            <Button variant={saved === lessonCount ? "secondary" : "primary"} onClick={() => saveLessons(courses)}>
              {saved === lessonCount ? t("saveAgain") : t("save")}
            </Button>
            {saved > 0 && <Button onClick={remove}>{t("remove")}</Button>}
          </div>
        )
      }
    />
  );
}
