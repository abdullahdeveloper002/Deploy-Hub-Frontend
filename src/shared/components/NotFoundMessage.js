import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/shared/components/ui/button";

// What a wrong address shows (see app/not-found.js and app/dashboard/not-found.js).
export default async function NotFoundMessage() {
  const t = await getTranslations("notFound");
  const common = await getTranslations("common");

  return (
    <div className="flex flex-col items-center text-center">
      {/* "404", with the dot of the logo as its zero. */}
      <p aria-hidden="true" className="flex items-center gap-2 font-heading text-7xl font-bold leading-none text-foreground sm:text-8xl">
        4
        <span className="flex size-[0.8em] items-center justify-center rounded-full bg-brand-soft">
          <span className="size-[0.34em] rounded-full bg-brand" />
        </span>
        4
      </p>

      <h1 className="mt-5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{t("title")}</h1>
      <p className="mt-2 max-w-sm text-sm text-fg-muted">{t("text")}</p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <ButtonLink variant="primary" size="lg" href="/dashboard">
          {t("dashboard")}
        </ButtonLink>
        <ButtonLink size="lg" href="/dashboard/playground">
          {common("openPlayground")}
        </ButtonLink>
      </div>
    </div>
  );
}
