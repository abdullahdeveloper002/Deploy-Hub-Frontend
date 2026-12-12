"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const DELAY = 350; // wait before the first tip shows, so passing the mouse over things stays quiet
const GAP = 8;
const MARGIN = 8;

// One custom tooltip for the whole app. Any element with a `data-tip="text"`
// attribute gets it: on mouse hover (after a short wait) and on keyboard focus.
// It replaces the browser's plain `title` tooltip, which can't be styled.
//
// Mounted once in the root layout. It listens on the document, so new elements
// need no extra code. Touch screens have no hover, so they never show it.
// The element should also have an `aria-label`, because the tip itself is hidden
// from screen readers.
export default function TooltipHost() {
  const [tip, setTip] = useState(null); // { target, text }
  const boxRef = useRef(null);
  const arrowRef = useRef(null);
  const pointed = useRef(null); // the element the mouse or keyboard is on
  const timer = useRef(0);
  const shown = useRef(false); // mirrors `tip`, so the listeners below can read it

  useEffect(() => {
    const closest = (node) => (node instanceof Element ? node.closest("[data-tip]") : null);
    const textOf = (el) => el?.getAttribute("data-tip")?.trim() || "";
    const hide = () => {
      clearTimeout(timer.current);
      setTip(null);
    };
    // `now` skips the wait: for the keyboard, and for moving from one tip to the next.
    const show = (el, now) => {
      clearTimeout(timer.current);
      if (!textOf(el)) return hide();
      const open = () => setTip({ target: el, text: textOf(el) });
      if (now) open();
      else timer.current = setTimeout(open, DELAY);
    };

    function onOver(event) {
      if (event.pointerType === "touch") return;
      const el = closest(event.target);
      if (el === pointed.current) return;
      pointed.current = el;
      if (!el) return hide();
      show(el, shown.current);
    }
    function onFocusIn(event) {
      const el = closest(event.target);
      // Only for the keyboard: clicking a button with the mouse also focuses it.
      if (!el || !event.target.matches(":focus-visible")) return;
      pointed.current = el;
      show(el, true);
    }
    function onFocusOut(event) {
      if (closest(event.target) === pointed.current) {
        pointed.current = null;
        hide();
      }
    }
    function onKeyDown(event) {
      if (event.key === "Escape") hide();
    }
    function onLeaveWindow() {
      pointed.current = null;
      hide();
    }
    // The text changed (a "Copy" button turning into "Copied!"), or was taken away
    // (a menu opened under the button), while the pointer is still there.
    const watcher = new MutationObserver((records) => {
      for (const record of records) {
        if (record.target !== pointed.current) continue;
        show(record.target, true);
      }
    });
    watcher.observe(document.body, { attributes: true, attributeFilter: ["data-tip"], subtree: true });

    // A press, a scroll or a resize hides the tip, and the page may have changed under it.
    const events = [
      ["pointerover", onOver],
      ["focusin", onFocusIn],
      ["focusout", onFocusOut],
      ["keydown", onKeyDown],
      ["pointerdown", hide],
      ["wheel", hide],
    ];
    for (const [name, handler] of events) document.addEventListener(name, handler, true);
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);
    window.addEventListener("scroll", hide, true);
    window.addEventListener("resize", hide);
    // The element a tip points at can disappear (the page changed): drop the tip.
    const guard = setInterval(() => {
      setTip((current) => (current && !current.target.isConnected ? null : current));
    }, 300);

    return () => {
      for (const [name, handler] of events) document.removeEventListener(name, handler, true);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
      clearInterval(guard);
      clearTimeout(timer.current);
      watcher.disconnect();
    };
  }, []);

  useEffect(() => {
    shown.current = tip !== null;
  }, [tip]);

  // Place the tip before the browser paints: below the element, or above it when
  // there is no room, and kept inside the screen. The little arrow points at the middle.
  useLayoutEffect(() => {
    const box = boxRef.current;
    const arrow = arrowRef.current;
    if (!tip || !box || !arrow) return;
    const rect = tip.target.getBoundingClientRect();
    const { width, height } = box.getBoundingClientRect();
    const middle = rect.left + rect.width / 2;
    const left = Math.min(Math.max(middle - width / 2, MARGIN), window.innerWidth - width - MARGIN);
    const above = rect.bottom + GAP + height > window.innerHeight - MARGIN && rect.top - GAP - height > MARGIN;
    box.style.left = `${left}px`;
    box.style.top = `${above ? rect.top - GAP - height : rect.bottom + GAP}px`;
    arrow.style.left = `${Math.min(Math.max(middle - left, 14), width - 14) - 5}px`;
    arrow.className = `absolute size-2.5 rotate-45 bg-surface ${
      above ? "-bottom-[0.3125rem] border-b border-r border-border-strong" : "-top-[0.3125rem] border-l border-t border-border-strong"
    }`;
  }, [tip]);

  if (!tip) return null;
  return createPortal(
    <div
      ref={boxRef}
      aria-hidden="true"
      style={{ position: "fixed", left: 0, top: 0 }}
      className="pointer-events-none z-[60] w-max max-w-64 rounded-md border border-border-strong bg-surface px-2.5 py-1.5 text-start text-xs font-medium leading-5 text-foreground shadow-lg shadow-black/10 motion-safe:animate-dialog-in dark:shadow-black/40"
    >
      <span ref={arrowRef} />
      {tip.text}
    </div>,
    document.body,
  );
}
