import AuthShowcase from "@/modules/auth/components/AuthShowcase";
import ThemeToggle from "@/modules/theme/components/ThemeToggle";
import Logo from "@/shared/components/Logo";

// Log in / sign up: on big screens a black panel on the left shows what Deploy
// Hub does, and the form is on the right. On phones only the form shows.
export default function AuthLayout({ children }) {
  return (
    <div className="grid flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <AuthShowcase />

      <div className="flex min-h-dvh flex-col bg-surface dark:bg-background">
        <header className="flex h-16 shrink-0 items-center justify-between gap-4 px-5 sm:px-8 lg:justify-end">
          {/* On big screens the name is on the left panel instead */}
          <Logo className="lg:hidden" />
          <ThemeToggle />
        </header>

        {/* Extra space below on tall windows, so the form sits in the true middle */}
        <main className="flex flex-1 items-center justify-center px-5 pb-6 pt-2 sm:px-8 [@media(min-height:760px)]:pb-16">
          <div className="w-full max-w-sm motion-safe:animate-rise-in">{children}</div>
        </main>
      </div>
    </div>
  );
}
