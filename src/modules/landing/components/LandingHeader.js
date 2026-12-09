import ThemeToggle from "@/modules/theme/components/ThemeToggle";
import Logo from "@/shared/components/Logo";
import { ButtonLink } from "@/shared/components/ui/button";

export const SECTIONS = [
  { id: "features", label: "Features" },
  { id: "how-it-works", label: "How it works" },
  { id: "frameworks", label: "Frameworks" },
];

// The bar across the top of the home page: one rounded pill that floats a
// little below the top edge and stays put while you scroll. Name on the left,
// section links in the middle (the two outer groups share the space equally,
// so the links are truly centered), actions on the right.
export default function LandingHeader({ signedIn }) {
  return (
    <header className="sticky top-3 z-30 mt-3 px-3 sm:px-5">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 rounded-full border border-border bg-surface/90 pl-6 pr-3 shadow-xs backdrop-blur-md">
        <div className="flex flex-1 items-center">
          <Logo />
        </div>

        <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full px-4 py-1.5 text-sm text-fg-muted transition-colors hover:bg-muted hover:text-foreground"
            >
              {s.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2">
          <ThemeToggle />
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
