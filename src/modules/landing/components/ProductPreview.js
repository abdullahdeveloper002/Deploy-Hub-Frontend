import { Check, ChevronRight, LayoutGrid, Lock, Play, Settings, SquareTerminal } from "lucide-react";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import { COURSES } from "@/modules/learn/data/courses";
import Wordmark from "@/shared/components/Wordmark";
import Badge from "@/shared/components/ui/badge";
import { buttonStyles } from "@/shared/components/ui/button";

// A picture of the app (made from HTML, not an image): one lesson, laid out
// like the real lesson page so it matches the product. A slim browser bar, the
// sidebar (big screens), then the lesson: its code, what it prints, and a
// quiz question that has just been answered.

const CODE = [
  "function greet(name) {",
  '  return "Hello, " + name;',
  "}",
  "",
  'console.log(greet("Muhammad Abdullah"));',
  'console.log(greet("Sam"));',
];

const OUTPUT = ["Hello, Muhammad Abdullah", "Hello, Sam"];

// The lesson shown, numbered from the real course so it stays right.
const LESSONS = COURSES.find((course) => course.id === "javascript").lessons;
const LESSON_NUMBER = LESSONS.findIndex((lesson) => lesson.id === "functions") + 1;

function Row({ icon, label, active, note }) {
  return (
    <span
      className={`flex h-7 items-center gap-2.5 rounded-md px-2.5 text-sm ${
        active ? "bg-brand-soft font-medium text-brand-fg" : "text-fg-muted"
      }`}
    >
      {icon}
      {label}
      {note && <span className="ml-auto text-xs text-fg-subtle">{note}</span>}
    </span>
  );
}

function Group({ title, children }) {
  return (
    <div className="flex flex-col gap-0.5">
      <p className="px-2 pb-1 text-[0.6875rem] font-medium uppercase tracking-wider text-fg-subtle">{title}</p>
      {children}
    </div>
  );
}

export default function ProductPreview() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative mx-auto w-full max-w-6xl cursor-default select-none text-left">
      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-xl shadow-black/5 dark:shadow-black/50">
        {/* Browser bar */}
        <div className="flex items-center justify-center border-b border-border bg-muted/60 px-4 py-2.5">
          <div className="flex w-full max-w-xs items-center justify-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1 text-xs text-fg-subtle">
            <Lock className="size-3" />
            <span className="truncate">learninghub/courses/javascript/functions</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-[13rem_minmax(0,1fr)]">
          {/* Sidebar: same groups and active style as the real one */}
          <aside className="hidden flex-col gap-3 border-r border-border bg-surface px-3 py-4 lg:flex">
            <p className="px-2 leading-none">
              <Wordmark className="text-lg" />
            </p>
            <span className={buttonStyles({ variant: "primary", size: "md", className: "w-full" })}>
              <Play className="size-4" />
              Continue learning
            </span>
            <Group title="Learn">
              <Row icon={<LayoutGrid className="size-4" />} label="Dashboard" />
              <Row icon={<SquareTerminal className="size-4" />} label="Playground" />
            </Group>
            <Group title="Courses">
              {COURSES.map((course) => (
                <Row
                  key={course.id}
                  icon={<CourseIcon id={course.id} className="size-4" />}
                  label={course.name}
                  active={course.id === "javascript"}
                  note={course.id === "javascript" ? "50%" : course.id === "html" ? "100%" : null}
                />
              ))}
            </Group>
            <Group title="More">
              <Row icon={<Settings className="size-4" />} label="Settings" />
            </Group>
          </aside>

          <div className="min-w-0 bg-background">
            <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-3 text-sm sm:px-6">
              <span className="hidden text-fg-muted sm:inline">JavaScript</span>
              <ChevronRight className="hidden size-3.5 text-fg-faint sm:inline" />
              <span className="font-semibold text-foreground">Functions</span>
              <Badge tone="brand" className="ml-auto">
                Lesson {LESSON_NUMBER} of {LESSONS.length}
              </Badge>
            </div>

            <div className="flex flex-col gap-4 p-4 sm:p-6">
              <div>
                <p className="text-xl font-semibold text-foreground">Functions</p>
                <p className="mt-1 text-sm text-fg-muted">
                  A function is a reusable piece of code. It takes parameters and can <code>return</code> a result.
                </p>
              </div>

              <div className="overflow-hidden rounded-lg border border-border bg-surface">
                <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
                  <span className="text-sm font-semibold text-foreground">Try it yourself</span>
                  <span className={buttonStyles({ variant: "primary", size: "sm" })}>
                    <Play className="size-3.5" />
                    Run
                  </span>
                </div>
                <div className="grid sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
                  <pre className="overflow-hidden px-4 py-3 font-mono text-xs leading-6 text-foreground">
                    {CODE.map((line, i) => (
                      <span key={i} className="block">
                        <span className="mr-4 inline-block w-3 text-right text-fg-faint">{i + 1}</span>
                        {line}
                      </span>
                    ))}
                  </pre>
                  <div className="border-t border-border bg-muted/40 px-4 py-3 sm:border-l sm:border-t-0">
                    <p className="text-xs font-medium text-fg-muted">Console</p>
                    <pre className="mt-2 font-mono text-xs leading-6 text-foreground">{OUTPUT.join("\n")}</pre>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-border bg-surface px-4 py-3">
                <p className="text-sm font-medium text-foreground">
                  What does <code>return</code> do?
                </p>
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-success/40 bg-success/10 px-3 py-1.5 font-medium text-success">
                    <Check className="size-3.5" />
                    Sends a value back
                  </span>
                  <span className="rounded-md border border-border px-3 py-1.5 text-fg-subtle">Prints a value</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
