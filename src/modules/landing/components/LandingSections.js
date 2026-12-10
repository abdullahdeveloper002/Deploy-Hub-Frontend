import Link from "next/link";
import { Fragment } from "react";
import { ArrowRight, Check, CircleHelp, Flame, Play, SquareTerminal, TrendingUp } from "lucide-react";
import { SECTIONS } from "@/modules/landing/components/LandingHeader";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import { COURSES, courseHref } from "@/modules/learn/data/courses";
import Logo from "@/shared/components/Logo";
import RingBackdrop from "@/shared/components/RingBackdrop";
import { ButtonLink } from "@/shared/components/ui/button";

// The parts of the home page below the hero. Everything listed here is
// something the app really does today.

const STEPS = [
  {
    title: "Read a short lesson",
    text: "One idea at a time, in plain words, with an example you can follow.",
  },
  {
    title: "Run the code",
    text: "Change the example and press Run. You see the result right away, with nothing to install.",
  },
  {
    title: "Check yourself",
    text: "Answer a couple of questions, mark the lesson done and move to the next one.",
  },
];

const FEATURES = [
  { icon: SquareTerminal, title: "Code in the browser", text: "An editor on every lesson: HTML and CSS show as a page, JavaScript prints to a console." },
  { icon: Play, title: "Playground", text: "A blank page to try your own ideas. Your draft is kept for next time." },
  { icon: CircleHelp, title: "Quick quizzes", text: "Find out at once whether you got it, with a line explaining why." },
  { icon: TrendingUp, title: "Progress tracking", text: "See how far you are in each course and carry on from the lesson you left." },
  { icon: Flame, title: "Day streak", text: "A small count of the days in a row you have learned something." },
  { icon: Check, title: "No setup", text: "Everything runs in your browser. Open a lesson and start typing." },
];

function SectionIntro({ eyebrow, title, text }) {
  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      <p className="inline-flex rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-fg-muted">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-pretty text-fg-muted">{text}</p>}
    </div>
  );
}

export function Courses({ signedIn }) {
  return (
    <section id="courses" className="scroll-mt-20 border-y border-border bg-surface/60">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionIntro
          eyebrow="Courses"
          title="Pick where to start"
          text="Four courses, from your first tag to data structures and algorithms."
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COURSES.map((course, i) => (
            <li key={course.id} className="reveal" style={{ "--reveal-i": i }}>
              <Link
                href={signedIn ? courseHref(course.id) : "/signup"}
                className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-brand"
              >
                <span className="flex size-11 items-center justify-center rounded-lg bg-brand-soft text-brand-fg ring-1 ring-inset ring-brand/15">
                  <CourseIcon id={course.id} className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{course.name}</h3>
                <p className="mt-2 text-sm text-pretty text-fg-muted">{course.description}</p>
                <span className="mt-auto flex items-center justify-between pt-6 text-sm">
                  <span className="text-fg-subtle">{course.lessons.length} lessons</span>
                  <span className="inline-flex items-center gap-1 font-medium text-brand-fg">
                    Start
                    <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </span>
              </Link>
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
      <SectionIntro eyebrow="How it works" title="Learn by doing, in three steps" />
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
          title="Everything you need to practise"
          text="Reading is half of it. The other half is typing the code yourself."
        />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="group bg-surface p-6 transition-colors hover:bg-muted/50 sm:p-7">
              {/* The card itself stays put; what is inside it eases in, one card after another along a row. */}
              <div className="reveal" style={{ "--reveal-i": i % 3 }}>
                <span className="flex size-10 items-center justify-center rounded-lg bg-brand-soft text-brand-fg ring-1 ring-inset ring-brand/15 [&_svg]:size-[1.125rem]">
                  <Icon />
                </span>
                <h3 className="mt-4 font-semibold text-foreground">{title}</h3>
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
      {/* Plain card in the page's own colours (white in light, dark surface in dark), with the brand colour only on the button */}
      <div className="reveal relative isolate overflow-hidden rounded-xl border border-border bg-surface px-6 py-16 text-center shadow-sm sm:px-12 sm:py-20">
        <RingBackdrop className="-z-10 top-1/2" />
        <div>
          <p className="inline-flex items-center gap-2 rounded-md border border-border bg-muted px-2.5 py-1 text-xs font-medium text-fg-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
            Ready when you are
          </p>
          {/* Two lines, like the hero: the action first, the promise softer. */}
          <h2 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-balance text-foreground sm:text-5xl">
            Your first lesson{" "}
            <span className="block text-fg-muted">takes four minutes</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-pretty text-fg-muted">
            Make an account, open a lesson and run your first line of code.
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
                  Start learning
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
          <span>© {new Date().getFullYear()} Learning Hub</span>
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
              <Link href={link.href} className="rounded-sm transition-colors hover:text-foreground">
                {link.label}
              </Link>
            </Fragment>
          ))}
        </nav>
      </div>
    </footer>
  );
}
