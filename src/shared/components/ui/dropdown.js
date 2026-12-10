"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const ITEM =
  "flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm text-fg-muted transition-colors " +
  "hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground focus-visible:outline-none " +
  "aria-checked:font-medium aria-checked:text-foreground";

// A button showing what is picked; clicking it lists the choices.
// `options`: [{ value, label, icon }]. `label` says what is being chosen.
export default function Dropdown({ label, options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  const buttonRef = useRef(null);
  const current = options.find((option) => option.value === value);

  // Opening puts the keyboard on the picked choice; clicking outside closes.
  useEffect(() => {
    if (!open) return;
    boxRef.current.querySelector("[aria-checked=true]")?.focus({ preventScroll: true });
    function onPointerDown(event) {
      if (!boxRef.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function close() {
    setOpen(false);
    buttonRef.current.focus();
  }

  function onKeyDown(event) {
    if (!open) return;
    if (event.key === "Escape") return close();
    if (event.key === "Tab") return setOpen(false);
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const items = [...boxRef.current.querySelectorAll("[role=menuitemradio]")];
    const step = event.key === "ArrowDown" ? 1 : -1;
    items[(items.indexOf(document.activeElement) + step + items.length) % items.length].focus();
  }

  return (
    <div ref={boxRef} onKeyDown={onKeyDown} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${label}: ${current.label}`}
        // Its own style, not the Button one: nothing here moves or shrinks on click.
        className="flex h-(--h-md) w-44 items-center gap-2 rounded-(--radius-control) border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-muted"
      >
        <span className="mr-auto flex items-center gap-2 [&_svg]:text-brand-fg">
          {current.icon}
          {current.label}
        </span>
        <ChevronDown className={`text-fg-subtle transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={label}
          className="absolute left-0 top-full z-30 mt-2 w-full rounded-lg border border-border bg-surface p-1.5 shadow-lg shadow-black/10 dark:shadow-black/50"
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="menuitemradio"
              aria-checked={option.value === value}
              onClick={() => {
                onChange(option.value);
                close();
              }}
              className={ITEM}
            >
              {option.icon}
              {option.label}
              {option.value === value && <Check className="ml-auto text-brand-fg" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
