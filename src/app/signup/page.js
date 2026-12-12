import Link from "next/link";
import { getTranslations } from "next-intl/server";
import AuthForm from "@/modules/account/components/AuthForm";
import ThemeCorner from "@/shared/components/ThemeCorner";
import Wordmark from "@/shared/components/Wordmark";

export const metadata = { title: "Create account", robots: { index: false } };

export default async function SignupPage() {
  const t = await getTranslations("account");

  return (
    <main className="relative flex flex-1 flex-col items-center justify-center gap-6 px-4 py-8 sm:px-6">
      <ThemeCorner />
      <Link href="/" aria-label="Learning Hub, home page">
        <Wordmark className="text-xl" />
      </Link>
      <AuthForm mode="signup" />
      <Link href="/dashboard" className="py-2 text-sm text-fg-muted hover:text-foreground">
        {t("backHome")}
      </Link>
    </main>
  );
}
