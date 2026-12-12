"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { LOCALE_COOKIE } from "@/i18n/locales";

// Saves the pick in a cookie (the server reads it on every page) and draws the
// page again in the new language.
export function useSetLocale() {
  const router = useRouter();
  const [, startTransition] = useTransition();

  return (code) => {
    document.cookie = `${LOCALE_COOKIE}=${code}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => router.refresh());
  };
}
