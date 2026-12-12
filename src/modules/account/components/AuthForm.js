"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { logIn, signUp } from "@/modules/account/lib/account";
import { Button } from "@/shared/components/ui/button";

const INPUT =
  "h-(--h-md) w-full rounded-(--radius-control) border border-border bg-surface px-3 text-base text-foreground placeholder:text-fg-faint hover:border-border-strong focus:border-brand focus:outline-none sm:text-sm";

// The log in and create account form (`mode`: "login" or "signup").
export default function AuthForm({ mode }) {
  const t = useTranslations("account");
  const router = useRouter();
  const signup = mode === "signup";
  const [error, setError] = useState(null);
  const [pending, setPending] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError(null);
    const details = { name: form.get("name"), email: form.get("email"), password: form.get("password") };
    const result = await (signup ? signUp(details) : logIn(details));
    if (result.error) {
      setError(result.error);
      setPending(false);
      return;
    }
    router.replace("/dashboard");
    router.refresh();
  }

  return (
    <div className="w-full max-w-sm rounded-xl border border-border bg-surface p-6 sm:p-8">
      <h1 className="text-xl font-semibold tracking-tight text-foreground">{t(signup ? "signupTitle" : "loginTitle")}</h1>
      <p className="mt-1.5 text-sm text-fg-muted">{t(signup ? "signupText" : "loginText")}</p>

      <form onSubmit={submit} className="mt-6 flex flex-col gap-4" noValidate>
        {signup && (
          <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
            {t("name")}
            <input name="name" type="text" autoComplete="name" required maxLength={60} className={INPUT} />
          </label>
        )}
        <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
          {t("email")}
          <input name="email" type="email" inputMode="email" autoComplete="email" required className={INPUT} dir="ltr" />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
          {t("password")}
          <input
            name="password"
            type="password"
            autoComplete={signup ? "new-password" : "current-password"}
            required
            minLength={8}
            className={INPUT}
            dir="ltr"
          />
          {signup && <span className="text-xs font-normal text-fg-subtle">{t("passwordHint")}</span>}
        </label>

        {error && (
          <p role="alert" className="rounded-(--radius-control) border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
            {t(`errors.${error}`)}
          </p>
        )}

        <Button type="submit" variant="primary" size="lg" disabled={pending}>
          {pending ? t("working") : t(signup ? "signup" : "login")}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-fg-muted">
        {t(signup ? "haveAccount" : "noAccount")}{" "}
        <Link href={signup ? "/login" : "/signup"} className="font-medium text-brand-fg hover:underline">
          {t(signup ? "login" : "signup")}
        </Link>
      </p>
      {signup && (
        <p className="mt-2 text-center text-xs text-fg-subtle">
          <Link href="/privacy" className="hover:text-foreground">
            {t("privacy")}
          </Link>
        </p>
      )}
    </div>
  );
}
