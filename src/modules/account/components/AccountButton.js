"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useAccount } from "@/modules/account/lib/account";
import { buttonStyles } from "@/shared/components/ui/button";

// In a header: "Log in" for a guest, the first letter of the name (a link to
// Settings) for someone logged in. Nothing while it is not known yet.
export default function AccountButton() {
  const t = useTranslations("nav");
  const { status, user } = useAccount();

  if (status === "in") {
    return (
      <Link
        href="/dashboard/settings"
        aria-label={user.name}
        title={user.name}
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand-fg transition-colors hover:bg-brand-soft/70"
      >
        {user.name.trim().charAt(0).toUpperCase()}
      </Link>
    );
  }
  if (status === "out") {
    return (
      <Link href="/login" className={buttonStyles({ variant: "ghost", size: "sm", className: "hidden sm:inline-flex" })}>
        {t("login")}
      </Link>
    );
  }
  return null;
}
