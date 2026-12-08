import Link from "next/link";
import {
  ArrowRight,
  FolderTree,
  GitBranch,
  History,
  RotateCw,
  Share2,
  SquareTerminal,
} from "lucide-react";
import { SECTIONS } from "@/modules/landing/components/LandingHeader";
import Logo from "@/shared/components/Logo";
import { ButtonLink } from "@/shared/components/ui/button";
import { FRAMEWORKS } from "@/shared/lib/frameworks";

// The parts of the home page below the hero. Everything listed here is
// something the app really does today.

const STEPS = [
  {
    title: "Connect GitHub",
    text: "Sign in with GitHub, or link it later from Settings. Private repositories work too.",
  },
  {
    title: "Pick a repository",
    text: "Choose a repo from your list. In a monorepo, pick the folder that holds your app.",
  },
  {
    title: "Get a live URL",
    text: "Deploy Hub installs, builds and hosts it, then gives your project its own address.",
  },
];

const FEATURES = [
  { icon: GitBranch, title: "GitHub import", text: "Your most recently updated repositories, public and private, one click away." },
  { icon: FolderTree, title: "Monorepo ready", text: "Point a project at any folder in the repo with the Root Directory setting." },
  { icon: SquareTerminal, title: "Live build logs", text: "Watch every step of the build as it happens, and see exactly why one failed." },
  { icon: RotateCw, title: "One-click redeploy", text: "Pull the latest code and build again whenever you want, straight from the project page." },
  { icon: History, title: "Deployment history", text: "Every build is kept with its status, commit and log, so you can look back any time." },
  { icon: Share2, title: "Public share link", text: "Open your local deployment to the internet with a temporary link you can send to anyone." },
];

function SectionIntro({ eyebrow, title, text }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-medium text-fg-subtle">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-pretty text-fg-muted">{text}</p>}
    </div>
  );
}

export function Frameworks() {
  return (
    <section id="frameworks" className="scroll-mt-20 border-y border-border bg-surface/60">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
        <SectionIntro eyebrow="Frameworks" title="Your framework, detected automatically" />
        {/* 3 × 3 on wide screens; with two columns the last one takes the full row */}
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FRAMEWORKS.map(({ name, mark, output }) => (
            <li
              key={name}
              className="group flex items-center gap-3.5 rounded-full border border-border bg-surface py-2 pl-2 pr-5 shadow-xs transition-colors hover:border-border-strong sm:last:col-span-2 lg:last:col-span-1"
            >
              <span
                aria-hidden="true"
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-soft font-display text-sm font-semibold text-brand-fg transition-colors group-hover:bg-brand group-hover:text-brand-contrast"
              >
                {mark}
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block truncate text-sm font-medium text-foreground">{name}</span>
                <span className="mt-1 block truncate text-xs text-fg-subtle">
                  {output ? (
                    <>
                      Output <code className="font-mono text-fg-muted">{output}</code>
                    </>
                  ) : (
                    "No build step"
                  )}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionIntro eyebrow="How it works" title="From repository to live site in three steps" />
      <ol className="relative mt-14 grid gap-6 md:grid-cols-3">
        {/* The line joining the steps (wide screens) */}
        <span
          aria-hidden="true"
          className="absolute left-[16.6%] right-[16.6%] top-5 hidden h-px bg-border-strong md:block"
        />
        {STEPS.map((step, i) => (
          <li key={step.title} className="relative flex flex-col items-center text-center">
            <span className="flex size-10 items-center justify-center rounded-full bg-brand font-display text-sm font-semibold text-brand-contrast shadow-sm">
              {i + 1}
            </span>
            <h3 className="mt-5 font-semibold text-foreground">{step.title}</h3>
            <p className="mt-2 max-w-xs text-sm text-pretty text-fg-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 border-t border-border bg-surface/60">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionIntro
          eyebrow="Features"
          title="Everything you need to ship a website"
          text="The parts of deploying that usually take an afternoon, handled for you."
        />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="group bg-surface p-6 transition-colors hover:bg-muted/50 sm:p-7">
              <span className="flex size-12 items-center justify-center rounded-full bg-brand-soft text-brand-fg transition-transform group-hover:-translate-y-0.5 [&_svg]:size-[18px]">
                <Icon />
              </span>
              <h3 className="mt-5 font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm text-pretty text-fg-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FinalCta({ signedIn }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <div className="rounded-3xl border border-border bg-surface px-6 py-16 text-center sm:px-12">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
            Your next deploy is a few clicks away
          </h2>
          <p className="mx-auto mt-4 max-w-md text-pretty text-fg-muted">
            Connect a repository and watch it go live, with no servers or config files to set up.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {signedIn ? (
              <ButtonLink href="/dashboard" variant="primary" size="xl" className="group">
                Go to dashboard
                <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
              </ButtonLink>
            ) : (
              <>
                <ButtonLink href="/signup" variant="primary" size="xl" className="group">
                  Start deploying
                  <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                </ButtonLink>
                <ButtonLink href="/login" size="xl">
                  Log in
                </ButtonLink>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-fg-subtle sm:flex-row sm:px-8">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="hidden sm:inline">·</span>
          <span>© {new Date().getFullYear()} Deploy Hub</span>
        </div>
        <nav aria-label="Footer" className="flex gap-5">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="rounded-full transition-colors hover:text-foreground">
              {s.label}
            </a>
          ))}
          <Link href="/login" className="rounded-full transition-colors hover:text-foreground">
            Log in
          </Link>
        </nav>
      </div>
    </footer>
  );
}
