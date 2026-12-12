"use client";

import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

const WIDTH = 288;
const MARGIN = 8;

// A hard word in a lesson. Tapping it opens a small box with its meaning; a tap
// elsewhere, Escape, or scrolling closes it.
export default function Term({ text, meaning }) {
  const t = useTranslations("glossary");
  const [box, setBox] = useState(null); // { left, top }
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
    setBox({ left: Math.min(Math.max(rect.left, MARGIN), window.innerWidth - width - MARGIN), top: rect.bottom + 6, width });
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-expanded={box !== null}
        aria-describedby={box ? id : undefined}
        title={t("label", { word: text })}
        className="cursor-help rounded-sm border-b border-dotted border-fg-subtle text-inherit hover:border-brand hover:text-brand-fg"
      >
        {text}
      </button>
      {box &&
        createPortal(
          <span
            ref={boxRef}
            id={id}
            role="tooltip"
            dir="ltr"
            style={{ position: "fixed", left: box.left, top: box.top, width: box.width }}
            className="z-50 block rounded-lg border border-border-strong bg-surface p-3 text-start text-sm font-normal leading-6 text-foreground shadow-lg shadow-black/10 dark:shadow-black/50"
          >
            <span className="block text-xs font-medium uppercase tracking-wide text-fg-subtle">{text}</span>
            {meaning.split("`").map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part))}
          </span>,
          document.body,
        )}
    </>
  );
}
