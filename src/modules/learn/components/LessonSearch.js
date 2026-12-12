"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import { lessonHref } from "@/modules/learn/data/paths";
import { searchLessons } from "@/modules/learn/lib/search";
import { Button } from "@/shared/components/ui/button";
import { IconTile } from "@/shared/components/ui/layout";

// The word list is made from the lesson text, which the browser doesn't have, so
// it is downloaded the first time it is needed and then kept.
let index;
let request;

function loadIndex() {
  request ??= fetch("/api/search-index")
    .then((response) => {
      if (!response.ok) throw new Error(`search index: ${response.status}`);
      return response.json();
    })
    .then((loaded) => (index = loaded))
    .catch((error) => {
      request = undefined; // so "Try again" really asks again
      throw error;
    });
  return request;
}

// Starts the download early, when the pointer reaches the field.
const warmUp = () => void loadIndex().catch(() => {});

// Downloads once `wanted`. `index` is undefined until it has arrived.
function useSearchIndex(wanted) {
  const [state, setState] = useState({ index, failed: false });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!wanted) return;
    let current = true;
    loadIndex().then(
      (loaded) => current && setState({ index: loaded, failed: false }),
      () => current && setState({ index: undefined, failed: true }),
    );
    return () => {
      current = false;
    };
  }, [wanted, attempt]);

  function retry() {
    setState({ index: undefined, failed: false });
    setAttempt((n) => n + 1);
  }

  return { ...state, retry };
}

// The search bar, with its results dropping down under it. Focus stays in the
// field; the arrow keys move the highlight (the "combobox" pattern, so screen
// readers follow it too).
//
// On phones the results are as wide as the row around the bar, so that row has
// to be `relative`.
export default function LessonSearch() {
  const t = useTranslations("search");
  const common = useTranslations("common");
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [wanted, setWanted] = useState(false);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const listId = useId();
  const optionId = (i) => `${listId}-${i}`;

  const { index: lessons, failed, retry } = useSearchIndex(wanted);
  const typed = query.trim();
  const shown = open && typed !== "";
  const results = shown && lessons ? searchLessons(lessons, typed) : [];
  const current = results[active];

  // Keep the highlighted row in sight when the arrow keys move past the edge.
  useEffect(() => {
    if (shown) listRef.current?.querySelector("[aria-selected=true]")?.scrollIntoView({ block: "nearest" });
  }, [active, query, shown]);

  function type(value) {
    setQuery(value);
    setActive(0);
    setOpen(true);
  }

  function onKeyDown(event) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Escape") {
      // First Escape closes the results, the next one empties the field.
      if (shown) setOpen(false);
      else setQuery("");
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!shown) return setOpen(true);
      const step = event.key === "ArrowDown" ? 1 : -1;
      if (results.length) setActive((i) => (i + step + results.length) % results.length);
    } else if (event.key === "Enter" && current) {
      event.preventDefault();
      setOpen(false);
      router.push(lessonHref(current.courseId, current.lessonId));
    }
  }

  return (
    <div
      className="min-w-0 flex-1 sm:relative sm:max-w-xs"
      // Closes when focus leaves the bar and its results.
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
    >
      <div
        onPointerEnter={warmUp}
        // `scroll-mt`: stops below the page header when it is scrolled to.
        className="flex h-(--h-md) scroll-mt-[4.5rem] items-center gap-2 rounded-(--radius-control) border border-border bg-surface ps-3 pe-1 transition-colors focus-within:border-brand hover:border-border-strong focus-within:hover:border-brand"
      >
        <Search aria-hidden="true" className="size-4 shrink-0 text-fg-subtle" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-label={t("label")}
          aria-expanded={results.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={current ? optionId(active) : undefined}
          autoComplete="off"
          spellCheck="false"
          enterKeyHint="go"
          placeholder={t("label")}
          value={query}
          onFocus={(event) => {
            setWanted(true);
            setOpen(true);
            // Phones: move the bar to the top, so the keyboard doesn't cover the results.
            if (window.matchMedia("(max-width: 639px)").matches) event.currentTarget.parentElement.scrollIntoView();
          }}
          onChange={(event) => type(event.target.value)}
          onKeyDown={onKeyDown}
          // 1rem on phones, or they zoom in when the field is focused.
          className="min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-fg-faint sm:text-sm"
        />
        {query && (
          <button
            type="button"
            aria-label={t("clear")}
            onClick={() => {
              type("");
              inputRef.current.focus();
            }}
            className="flex size-7 shrink-0 items-center justify-center rounded text-fg-subtle hover:bg-muted hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <div
        // Keeps focus in the field while the mouse is used on the results.
        onMouseDown={(event) => event.preventDefault()}
        hidden={!shown}
        className="absolute inset-x-0 top-full z-10 mt-2 overflow-hidden rounded-lg border border-border bg-surface shadow-lg shadow-black/10 sm:start-auto sm:w-[26rem] dark:shadow-black/50"
      >
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={t("found")}
          // The arrow keys move through it from the field, so Tab skips it.
          tabIndex={-1}
          className={`max-h-[min(22rem,40vh)] overflow-y-auto ${results.length ? "p-2" : ""}`}
        >
          {results.map((result, i) => (
            <li key={`${result.courseId}/${result.lessonId}`} id={optionId(i)} role="option" aria-selected={i === active}>
              <Link
                href={lessonHref(result.courseId, result.lessonId)}
                tabIndex={-1}
                onClick={() => setOpen(false)}
                onMouseMove={() => setActive(i)}
                className={`flex items-center gap-3 rounded-lg px-2.5 py-2 ${i === active ? "bg-brand-soft" : ""}`}
              >
                <IconTile>
                  <CourseIcon id={result.courseId} />
                </IconTile>
                <span className="min-w-0 flex-1">
                  <span className={`block truncate text-sm font-semibold ${i === active ? "text-brand-fg" : "text-foreground"}`}>
                    {result.title}
                  </span>
                  <span className="block truncate text-xs text-fg-muted">
                    {result.courseName}
                    {result.heading && ` · ${result.heading}`}
                  </span>
                </span>
                <span className="shrink-0 text-xs text-fg-subtle">{common("minutes", { count: result.minutes })}</span>
              </Link>
            </li>
          ))}
        </ul>

        {!results.length && (
          <div className="px-4 py-5 text-center text-sm text-fg-muted">
            {failed ? (
              <>
                <p>{t("failed")}</p>
                <Button
                  size="sm"
                  className="mt-3"
                  onClick={() => {
                    inputRef.current.focus();
                    retry();
                  }}
                >
                  {common("tryAgain")}
                </Button>
              </>
            ) : (
              <p>{lessons ? t("none", { query: typed }) : common("loading")}</p>
            )}
          </div>
        )}
      </div>
      <p role="status" className="sr-only">
        {shown && lessons && t("count", { count: results.length })}
      </p>
    </div>
  );
}
