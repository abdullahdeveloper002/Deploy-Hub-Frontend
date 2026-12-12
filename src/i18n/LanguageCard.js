"use client";

import { Check, ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSetLocale } from "@/i18n/language";
import { LOCALES } from "@/i18n/locales";
import SettingsSection from "@/modules/account/components/SettingsSection";

const GAP = 6; // space between the button and the list, in px
const EDGE = 12; // keep this far from the screen edge, in px

// Settings: the language of the menus and buttons. A custom drop-down. The list is
// drawn on the page itself (not inside the card), so the card can never cut it off.
export default function LanguageCard() {
  const t = useTranslations("settings.language");
  const locale = useLocale();
  const setLocale = useSetLocale();
  const listId = useId();
  const buttonRef = useRef(null);
  const listRef = useRef(null);
  const [place, setPlace] = useState(null); // null = closed
  const [active, setActive] = useState(0);

  const open = place !== null;
  const selected = Math.max(0, LOCALES.findIndex(({ code }) => code === locale));
  const current = LOCALES[selected];

  function openList(index = selected) {
    const box = buttonRef.current.getBoundingClientRect();
    const below = window.innerHeight - box.bottom - GAP - EDGE;
    const above = box.top - GAP - EDGE;
    // Open downwards when it fits (or when there is more room below), else upwards.
    const down = below >= 280 || below >= above;
    const room = Math.max(140, down ? below : above);
    setPlace({
      left: Math.max(EDGE, Math.min(box.left, window.innerWidth - box.width - EDGE)),
      width: box.width,
      maxHeight: Math.min(room, 384),
      ...(down ? { top: box.bottom + GAP } : { bottom: window.innerHeight - box.top + GAP }),
    });
    setActive(index);
  }

  function close() {
    setPlace(null);
  }

  function choose(code) {
    close();
    buttonRef.current?.focus();
    if (code !== locale) setLocale(code);
  }

  // Close on a click outside, on page scroll, and when the window changes size.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (!buttonRef.current?.contains(event.target) && !listRef.current?.contains(event.target)) close();
    };
    const onScroll = (event) => {
      if (!listRef.current?.contains(event.target)) close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  // Keep the highlighted language in view. Only the list scrolls, never the page.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.children[active];
    if (!item) return;
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop - 6;
    else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight + 6;
    }
  }, [open, active]);

  function onKeyDown(event) {
    const last = LOCALES.length - 1;
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!open) openList();
        else setActive((index) => Math.min(index + 1, last));
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!open) openList();
        else setActive((index) => Math.max(index - 1, 0));
        break;
      case "Home":
        if (open) {
          event.preventDefault();
          setActive(0);
        }
        break;
      case "End":
        if (open) {
          event.preventDefault();
          setActive(last);
        }
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (open) choose(LOCALES[active].code);
        else openList();
        break;
      case "Escape":
        if (open) {
          event.preventDefault();
          close();
        }
        break;
      case "Tab":
        close();
        break;
    }
  }

  return (
    <SettingsSection
      id="language"
      title={t("title")}
      description={t("text")}
      action={
        <>
          <button
            ref={buttonRef}
            type="button"
            role="combobox"
            aria-label={t("title")}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={listId}
            aria-activedescendant={open ? `${listId}-${active}` : undefined}
            onClick={() => (open ? close() : openList())}
            onKeyDown={onKeyDown}
            className="flex h-(--h-md) w-44 cursor-pointer items-center justify-between gap-2 rounded-(--radius-control) border border-border bg-surface ps-4 pe-3 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-muted"
          >
            <span lang={current.code} className="truncate">
              {current.name}
            </span>
            <ChevronDown aria-hidden="true" className={`shrink-0 text-fg-subtle transition-transform ${open ? "rotate-180" : ""}`} />
          </button>

          {open &&
            createPortal(
              <ul
                ref={listRef}
                id={listId}
                role="listbox"
                aria-label={t("title")}
                style={place}
                className="fixed z-50 overflow-y-auto overscroll-contain rounded-lg border border-border bg-surface p-1.5 shadow-lg shadow-black/10 dark:shadow-black/50"
              >
                {LOCALES.map(({ code, name }, index) => (
                  <li
                    key={code}
                    id={`${listId}-${index}`}
                    role="option"
                    lang={code}
                    aria-selected={code === locale}
                    onPointerEnter={() => setActive(index)}
                    onClick={() => choose(code)}
                    className={`flex min-h-10 cursor-pointer items-center gap-2 rounded-md px-3 text-sm transition-colors ${
                      index === active ? "bg-muted text-foreground" : "text-fg-muted"
                    } ${code === locale ? "font-medium text-foreground" : ""}`}
                  >
                    <span className="truncate">{name}</span>
                    {code === locale && <Check aria-hidden="true" className="ms-auto shrink-0 text-brand-fg" />}
                  </li>
                ))}
              </ul>,
              document.body,
            )}
        </>
      }
    />
  );
}
