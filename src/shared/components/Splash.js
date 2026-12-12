"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import Wordmark from "@/shared/components/Wordmark";

// How long the splash stays at least (from the start of the page load), so it
// doesn't just flicker on a fast computer.
const MIN_MS = 900;
const FADE_MS = 300;

// The first thing shown when the website is opened: the name in the middle with
// a loading line under it, until the page has loaded. It is in the server's
// HTML, so it is there from the first paint. Moving between pages afterwards
// doesn't show it again. (globals.css also hides it after a few seconds, in
// case scripts don't run.)
export default function Splash() {
  const t = useTranslations("common");
  const [stage, setStage] = useState("loading"); // then "leaving", then "gone"

  useEffect(() => {
    const timers = [];
    function leave() {
      const wait = Math.max(0, MIN_MS - performance.now());
      timers.push(setTimeout(() => setStage("leaving"), wait));
      timers.push(setTimeout(() => setStage("gone"), wait + FADE_MS));
    }
    if (document.readyState === "complete") leave();
    else window.addEventListener("load", leave, { once: true });
    return () => {
      window.removeEventListener("load", leave);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (stage === "gone") return null;

  return (
    <div role="status" className={`splash ${stage === "leaving" ? "splash-leaving" : ""}`}>
      <Wordmark className="text-3xl leading-none sm:text-4xl" />
      <span aria-hidden="true" className="splash-line" />
      <span className="sr-only">{t("loading")}</span>
    </div>
  );
}
