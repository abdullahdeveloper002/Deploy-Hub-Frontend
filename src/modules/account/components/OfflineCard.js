"use client";

import { useEffect, useState } from "react";
import SettingsSection from "@/modules/account/components/SettingsSection";
import { useCatalog } from "@/modules/learn/components/CatalogProvider";
import { canSave, countSaved, removeLessons, saveLessons, useSaveJob } from "@/modules/offline/lib/offline";
import { Button } from "@/shared/components/ui/button";

export default function OfflineCard() {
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

  let text = "Save every lesson on this device and read it without internet.";
  if (saving) text = `Saving ${job.done} of ${job.total} pages. Please keep the app open.`;
  else if (job?.failed) text = "Could not save everything. Check your internet and free space, then try again.";
  else if (saved === false) text = "Works on the published website, in a browser that can save pages.";
  else if (saved === lessonCount) text = "All lessons are saved. Running React and Python code still needs internet.";
  else if (saved > 0) text = `${saved} of ${lessonCount} lessons are saved.`;

  const ready = !saving && typeof saved === "number";

  return (
    <SettingsSection
      id="offline"
      title="Offline lessons"
      description={text}
      action={
        ready && (
          <div className="flex gap-2">
            <Button variant={saved === lessonCount ? "secondary" : "primary"} onClick={() => saveLessons(courses)}>
              {saved === lessonCount ? "Save again" : "Save lessons"}
            </Button>
            {saved > 0 && <Button onClick={remove}>Remove</Button>}
          </div>
        )
      }
    />
  );
}
