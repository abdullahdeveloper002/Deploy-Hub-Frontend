"use client"; // Error boundaries must be Client Components

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { Button } from "@/shared/components/ui/button";

export default function Error({ error, retry }) {
  const t = useTranslations("error");
  const common = useTranslations("common");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <h2 className="text-2xl font-semibold">{t("title")}</h2>
      <p className="max-w-md text-sm text-fg-muted">
        {t("text")}
      </p>
      <Button variant="primary" size="lg" onClick={() => retry()}>
        {common("tryAgain")}
      </Button>
    </div>
  );
}
