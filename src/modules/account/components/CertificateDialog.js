"use client";

import { Award, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useId, useState } from "react";
import { useAccount } from "@/modules/account/lib/account";
import { downloadCanvas, drawCertificate } from "@/modules/account/lib/certificate";
import { shades, useAccent } from "@/modules/theme/lib/accent";
import { Button, IconButton } from "@/shared/components/ui/button";
import { useModalDialog } from "@/shared/hooks/useModalDialog";
import { readStored, writeStored } from "@/shared/lib/storage";

const NAME_KEY = "certificate-name";

// Asks for the name to print, then saves the certificate as a picture.
export default function CertificateDialog({ course, onClose }) {
  const t = useTranslations("settings.certificate");
  const certificate = useTranslations("certificate");
  const dialog = useTranslations("dialog");
  const locale = useLocale();
  const { user } = useAccount();
  const accent = useAccent();
  const ref = useModalDialog(course !== null);
  const titleId = useId();
  const [typed, setTyped] = useState(null);
  const name = typed ?? readStored(NAME_KEY) ?? user?.name ?? "";

  function download() {
    const clean = name.trim();
    if (!clean || !course) return;
    writeStored(NAME_KEY, clean);
    const canvas = drawCertificate({
      name: clean,
      course: course.name,
      date: new Date(),
      brand: shades(accent).light.brand,
      labels: {
        heading: certificate("heading"),
        certifies: certificate("certifies"),
        completed: certificate("completed", { course: course.name }),
        date: certificate("date", { date: new Date().toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric" }) }),
      },
    });
    downloadCanvas(canvas, `certificate-${course.id}.png`);
    onClose();
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
      className="m-auto w-[calc(100%-2rem)] max-w-md overflow-hidden rounded-xl border border-border bg-surface p-0 text-foreground shadow-2xl shadow-black/20 backdrop:bg-black/50 motion-safe:animate-dialog-in dark:shadow-black/70 dark:backdrop:bg-black/70"
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          download();
        }}
      >
        <div className="flex items-start gap-4 px-6 py-6">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand-fg">
            <Award className="size-5" />
          </span>
          <div className="min-w-0 flex-1 pt-0.5">
            <h2 id={titleId} className="text-base font-semibold text-foreground">
              {t("title")}
            </h2>
            <p className="mt-1.5 text-sm text-fg-muted">{t("text")}</p>
            <label className="mt-4 block text-sm font-medium text-foreground">
              {t("name")}
              <input
                value={name}
                onChange={(event) => setTyped(event.target.value)}
                maxLength={60}
                autoComplete="name"
                className="mt-1.5 h-(--h-md) w-full rounded-(--radius-control) border border-border bg-surface px-3 text-sm font-normal text-foreground focus:border-brand focus:outline-none"
              />
            </label>
          </div>
          <IconButton label={dialog("close")} onClick={onClose} className="-me-2 -mt-1.5">
            <X />
          </IconButton>
        </div>
        <div className="flex flex-col-reverse gap-2 border-t border-border bg-muted/50 px-6 py-3 sm:flex-row sm:justify-end">
          <Button onClick={onClose}>{dialog("cancel")}</Button>
          <Button type="submit" variant="primary" disabled={!name.trim()}>
            {t("download")}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
