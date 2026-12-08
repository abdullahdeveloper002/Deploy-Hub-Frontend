import ThemeToggle from "@/modules/theme/components/ThemeToggle";
import Logo from "@/shared/components/Logo";
import { ButtonLink } from "@/shared/components/ui/button";

export const SECTIONS = [
  { id: "features", label: "Features" },
  { id: "how-it-works", label: "How it works" },
  { id: "frameworks", label: "Frameworks" },
];

// The bar across the top of the home page. It stays put while you scroll.
export default function LandingHeader({ signedIn }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Sections" className="hidden flex-1 items-center gap-1 md:flex">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full px-3.5 py-1.5 text-sm text-fg-muted transition-colors hover:bg-muted hover:text-foreground"
            >
              {s.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle className="mr-1 max-sm:hidden" />
          {signedIn ? (
            <ButtonLink href="/dashboard" variant="primary" size="sm">
              Dashboard
            </ButtonLink>
          ) : (
            <>
              <ButtonLink href="/login" variant="ghost" size="sm">
                Log in
              </ButtonLink>
              <ButtonLink href="/signup" variant="primary" size="sm">
                Sign up
              </ButtonLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
