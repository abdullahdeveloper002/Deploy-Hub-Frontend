import Link from "next/link";
import { Fragment } from "react";
import {
  ArrowRight,
  FolderTree,
  GitBranch,
  History,
  RotateCw,
  Share2,
  SquareTerminal,
} from "lucide-react";
import FrameworkRow from "@/modules/landing/components/FrameworkRow";
import { SECTIONS } from "@/modules/landing/components/LandingHeader";
import Logo from "@/shared/components/Logo";
import RingBackdrop from "@/shared/components/RingBackdrop";
import { ButtonLink } from "@/shared/components/ui/button";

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
    <div className="reveal mx-auto max-w-2xl text-center">
      <p className="inline-flex rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-fg-muted shadow-xs">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-pretty text-fg-muted">{text}</p>}
    </div>
  );
}

export function Frameworks() {
  return (
    <section id="frameworks" className="scroll-mt-20 border-y border-border bg-surface/60">
      <div className="mx-auto max-w-5xl px-5 pt-14 sm:px-8">
        <SectionIntro
          eyebrow="Frameworks"
          title="Your framework, detected automatically"
          text="Deploy Hub reads your project and picks the right build for it."
        />
      </div>
      {/* Same width as the header bar (its outer padding and max-w-6xl), so the strip runs edge to edge of it. */}
      <div className="px-3 pb-14 sm:px-5">
        <div className="reveal mx-auto max-w-6xl">
          <FrameworkRow />
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionIntro eyebrow="How it works" title="From repository to live site in three steps" />
      <ol className="relative mt-14 grid gap-6 md:grid-cols-3">
        {/* One line through the center of every number circle (wide screens).
            It runs from the middle of the first column to the middle of the
            last; the circles sit on top of it. */}
        <span
          aria-hidden="true"
          className="reveal-line absolute left-[16.6%] right-[16.6%] top-6 hidden h-px bg-border-strong md:block"
        />
        {STEPS.map((step, i) => (
          <li
            key={step.title}
            className="reveal relative flex flex-col items-center text-center"
            style={{ "--reveal-i": i }}
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-brand font-semibold text-brand-contrast ring-4 ring-brand-soft">
              {i + 1}
            </span>
            <h3 className="mt-5 font-semibold text-foreground">{step.title}</h3>
            <p className="mt-2 max-w-xs text-sm text-pretty text-fg-muted">{step.text}</p>
            {/* On phones the steps stack, so the connector is a short line down. */}
            {i < STEPS.length - 1 && (
              <span aria-hidden="true" className="mt-6 h-8 w-px bg-border-strong md:hidden" />
            )}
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
          {FEATURES.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="group bg-surface p-6 transition-colors hover:bg-muted/50 sm:p-7">
              {/* The card itself stays put; what is inside it eases in, one card after another along a row. */}
              <div className="reveal" style={{ "--reveal-i": i % 3 }}>
                <span className="flex size-12 items-center justify-center rounded-full bg-brand-soft text-brand-fg transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 [&_svg]:size-[1.125rem]">
                  <Icon />
                </span>
                <h3 className="mt-5 font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm text-pretty text-fg-muted">{text}</p>
              </div>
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
      {/* Always dark (like the sidebar and the framework console): a strong ending */}
      <div className="dark reveal relative isolate overflow-hidden rounded-3xl border border-border bg-surface px-6 py-16 text-center shadow-[inset_0_1px_0_0_rgb(255_255_255/0.05)] sm:px-12 sm:py-20">
        <RingBackdrop glow className="-z-10 top-1/2" />
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-fg-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
            Ready when you are
          </p>
          {/* Two lines, like the hero: the action first, the promise softer. */}
          <h2 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-balance text-foreground sm:text-5xl">
            Your next deploy{" "}
            <span className="block text-fg-muted">is a few clicks away</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-pretty text-fg-muted">
            Connect a repository and watch it go live, with no servers or config files to set up.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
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

const FOOTER_LINKS = [
  ...SECTIONS.map((section) => ({ href: `#${section.id}`, label: section.label })),
  { href: "/login", label: "Log in" },
];

export function LandingFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-fg-subtle sm:flex-row sm:px-8">
        <div className="flex items-center gap-3">
          <Logo />
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span>© {new Date().getFullYear()} Deploy Hub</span>
        </div>
        {/* A dot between neighbours; the links stay a plain row. */}
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:gap-x-3">
          {FOOTER_LINKS.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 && (
                <span aria-hidden="true" className="select-none max-[379px]:hidden">
                  ·
                </span>
              )}
              <Link href={link.href} className="rounded-full transition-colors hover:text-foreground">
                {link.label}
              </Link>
            </Fragment>
          ))}
        </nav>
      </div>
    </footer>
  );
}
