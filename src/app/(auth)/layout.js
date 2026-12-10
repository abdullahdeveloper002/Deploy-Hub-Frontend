import ThemeToggle from "@/modules/theme/components/ThemeToggle";
import Logo from "@/shared/components/Logo";

// Log in / sign up: the name and theme switch on top, the form in the middle.
export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-background">
      <header className="flex h-16 shrink-0 items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />
        <ThemeToggle />
      </header>

      {/* On tall windows the space below matches the header, so the form sits in the true middle */}
      <main className="flex flex-1 items-center justify-center px-5 pb-6 pt-2 sm:px-8 [@media(min-height:760px)]:pb-16">
        <div className="w-full max-w-[26rem] motion-safe:animate-rise-in">{children}</div>
      </main>
    </div>
  );
}
