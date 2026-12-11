import Link from "next/link";
import { lessonHref } from "@/modules/learn/data/courses";

// A course's topics, under their headings. Shown in the sidebar while
// you're in the course, and in the fold-away list on narrow screens.
export default function Topics({ course, current, onSelect }) {
  return (
    <div className="flex flex-col gap-3">
      {course.sections.map((section) => (
        <div key={section.title}>
          <p className="px-2.5 pb-1 pt-1.5 text-[0.6875rem] font-medium uppercase tracking-wider text-fg-subtle">
            {section.title}
          </p>
          <ul className="flex flex-col gap-0.5">
            {section.lessons.map((lesson) => {
              const active = lesson.id === current;
              return (
                <li key={lesson.id}>
                  <Link
                    href={lessonHref(course.id, lesson.id)}
                    onClick={onSelect}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-(--radius-control) px-2.5 py-1.5 text-sm transition-colors focus-visible:-outline-offset-2 ${
                      active ? "bg-brand-soft font-medium text-brand-fg" : "text-fg-muted hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {lesson.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
