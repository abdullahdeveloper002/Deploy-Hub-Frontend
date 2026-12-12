"use client";

import { Check, Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { useSetLocale } from "@/i18n/language";
import { LOCALES } from "@/i18n/locales";
import { IconButton } from "@/shared/components/ui/button";
import { useDismiss } from "@/shared/hooks/useDismiss";

// A globe button in the header: opens the list of languages.
export default function LanguageMenu() {
  const t = useTranslations("common");
  const current = useLocale();
  const setLocale = useSetLocale();
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  useDismiss(boxRef, open, setOpen);

  return (
    <div ref={boxRef} className="relative">
      <IconButton label={t("language")} onClick={() => setOpen((value) => !value)} aria-haspopup="true" aria-expanded={open}>
        <Globe className="size-[1.125rem]" />
      </IconButton>

      {open && (
        <ul
          aria-label={t("language")}
          className="absolute end-0 top-full z-30 mt-2 max-h-[min(24rem,70dvh)] w-44 overflow-y-auto rounded-lg border border-border bg-surface p-1.5 shadow-lg shadow-black/10 dark:shadow-black/50"
        >
          {LOCALES.map(({ code, name }) => (
            <li key={code}>
              <button
                type="button"
                lang={code}
                aria-current={code === current ? "true" : undefined}
                onClick={() => {
                  setOpen(false);
                  if (code !== current) setLocale(code);
                }}
                className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-start text-sm text-fg-muted transition-colors hover:bg-muted hover:text-foreground aria-[current]:font-medium aria-[current]:text-foreground"
              >
                {name}
                {code === current && <Check className="ms-auto text-brand-fg" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
