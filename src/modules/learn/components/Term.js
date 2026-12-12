"use client";

import { BookOpen, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IconButton } from "@/shared/components/ui/button";

const WIDTH = 304;
const MARGIN = 12;
const GAP = 10;
const CHARS_PER_LINE = 40;

// A hard word in a lesson. Tapping it opens a small card with its meaning,
// pointing at the word. A tap elsewhere, Escape, or scrolling closes it.
export default function Term({ text, meaning }) {
  const t = useTranslations("glossary");
  const dialog = useTranslations("dialog");
  const [box, setBox] = useState(null); // { left, width, above, edge, arrow }
  const buttonRef = useRef(null);
  const boxRef = useRef(null);
  const id = useId();

  useEffect(() => {
    if (!box) return;
    const close = () => setBox(null);
    function onPointerDown(event) {
      if (!buttonRef.current?.contains(event.target) && !boxRef.current?.contains(event.target)) close();
    }
    function onKeyDown(event) {
      if (event.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", close, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", close, true);
    };
  }, [box]);

  function toggle() {
    if (box) return setBox(null);
    const rect = buttonRef.current.getBoundingClientRect();
    const width = Math.min(WIDTH, window.innerWidth - MARGIN * 2);
    const left = Math.min(Math.max(rect.left + rect.width / 2 - width / 2, MARGIN), window.innerWidth - width - MARGIN);
    // About how tall the card is, to choose between below the word and above it.
    const height = 76 + Math.ceil(meaning.length / CHARS_PER_LINE) * 24;
    const above = rect.bottom + GAP + height > window.innerHeight - MARGIN && rect.top - GAP - height > MARGIN;
    setBox({
      left,
      width,
      above,
      edge: above ? window.innerHeight - rect.top + GAP : rect.bottom + GAP,
      // Where the little arrow sits: under the middle of the word, inside the card.
      arrow: Math.min(Math.max(rect.left + rect.width / 2 - left, 22), width - 22),
    });
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-expanded={box !== null}
        aria-describedby={box ? id : undefined}
        // Off while the meaning card is open, so the two never overlap.
        data-tip={box ? undefined : t("label", { word: text })}
        // Inline (not a block), so the underline sits right under the letters. A faint
        // tint and a dotted line mark it as a word you can tap.
        className={`inline cursor-help rounded px-0.5 text-inherit underline decoration-solid decoration-1 underline-offset-4 transition-colors box-decoration-clone hover:bg-brand-soft hover:text-brand-fg hover:decoration-brand ${
          box ? "bg-brand-soft text-brand-fg decoration-brand" : "bg-brand-soft/50 decoration-brand/60"
        }`}
      >
        {text}
      </button>
      {box &&
        createPortal(
          <div
            ref={boxRef}
            id={id}
            role="tooltip"
            dir="ltr"
            style={{
              position: "fixed",
              left: box.left,
              width: box.width,
              ...(box.above ? { bottom: box.edge } : { top: box.edge }),
            }}
            className="z-50 rounded-xl border border-border-strong bg-surface p-4 text-start shadow-xl shadow-black/15 motion-safe:animate-dialog-in dark:shadow-black/60"
          >
            <span
              aria-hidden="true"
              style={{ left: box.arrow - 6 }}
              className={`absolute size-3 rotate-45 bg-surface ${
                box.above ? "-bottom-1.5 border-b border-r border-border-strong" : "-top-1.5 border-l border-t border-border-strong"
              }`}
            />
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand-fg">
                <BookOpen className="size-4" />
              </span>
              <p className="min-w-0 flex-1 truncate text-sm font-semibold capitalize text-foreground">{text}</p>
              <IconButton
                label={dialog("close")}
                onClick={() => {
                  setBox(null);
                  buttonRef.current?.focus();
                }}
                className="-me-1.5 size-7"
              >
                <X className="size-4" />
              </IconButton>
            </div>
            <p className="mt-2.5 text-sm font-normal leading-6 text-fg-muted">
              {meaning.split("`").map((part, i) =>
                i % 2 ? (
                  <code key={i} className="rounded bg-muted px-1 py-0.5 font-mono text-[0.8125em] text-foreground">
                    {part}
                  </code>
                ) : (
                  part
                ),
              )}
            </p>
          </div>,
          document.body,
        )}
    </>
  );
}
