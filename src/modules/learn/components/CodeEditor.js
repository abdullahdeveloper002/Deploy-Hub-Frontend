"use client";

import { Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { JS_RUNNER_DOC, WEB_SANDBOX, cssDocument, webDocument } from "@/modules/learn/lib/runner";
import { Button } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import CopyButton from "@/shared/components/ui/copy-button";

const LINE_REM = 1.5;
const MIN_LINES = 10;
const MAX_LINES = 22;

const never = () => () => {};
const FILE_NAMES = { web: "index.html", css: "style.css", js: "script.js" };
const LEVELS = { error: "text-danger", warn: "text-warning", log: "text-foreground", info: "text-foreground" };

// "Try it yourself": edit the code on the left, see the result on the right
// (below on narrow screens). `kind`: "web" shows the code as a page, "css"
// styles a sample page with it, "js" shows what it prints. It runs once when the page opens, then on Run or
// Ctrl + Enter. "Reset" goes back to `initialCode`; `startCode` is what the box
// holds at first (a saved draft, if there is one). `stacked` keeps the result
// under the code at every width; `fixedHeight` stops the box sizing itself to
// the code.
export default function CodeEditor({
  initialCode,
  startCode = initialCode,
  kind,
  title = "Try it yourself",
  onChange,
  stacked = false,
  fixedHeight,
}) {
  const [code, setCode] = useState(startCode);
  const [run, setRun] = useState({ id: 0, code: startCode });
  const [output, setOutput] = useState([]);
  const [running, setRunning] = useState(false);
  // The frames are only made in the browser, so their load event can't be missed.
  const inBrowser = useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
  const frameRef = useRef(null);
  const gutterRef = useRef(null);
  const leaveOnTab = useRef(false);
  const runId = useRef(0);

  const lineCount = code.split("\n").length;
  const height = fixedHeight ?? `${Math.min(Math.max(lineCount, MIN_LINES), MAX_LINES) * LINE_REM + 1.5}rem`;

  // What a JavaScript run prints.
  useEffect(() => {
    if (kind !== "js") return;
    function onMessage(event) {
      if (event.source !== frameRef.current?.contentWindow || event.data.run !== runId.current) return;
      if (event.data.type === "done") setRunning(false);
      else setOutput((lines) => [...lines, event.data]);
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [kind]);

  function start(source) {
    runId.current += 1;
    setRun({ id: runId.current, code: source });
    if (kind !== "js") return;
    setOutput([]);
    setRunning(true);
    frameRef.current?.contentWindow?.postMessage({ code: source, run: runId.current }, "*");
  }

  function edit(next) {
    setCode(next);
    onChange?.(next);
  }

  function reset() {
    edit(initialCode);
    start(initialCode);
  }

  function onKeyDown(event) {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      start(code);
    } else if (event.key === "Escape") {
      leaveOnTab.current = true; // the next Tab moves on, as usual
    } else if (event.key === "Tab" && !event.shiftKey && !leaveOnTab.current) {
      event.preventDefault();
      const box = event.currentTarget;
      box.setRangeText("  ", box.selectionStart, box.selectionEnd, "end");
      edit(box.value);
    } else {
      leaveOnTab.current = false;
    }
  }

  return (
    <Card className="@container" aria-label={title}>
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div className="min-w-0">
          <h2 className="truncate text-[0.9375rem] font-semibold text-foreground">{title}</h2>
          <p className="hidden truncate text-xs text-fg-subtle @md:block">Ctrl + Enter runs your code</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <CopyButton value={code} label="Copy code" />
          <Button size="sm" onClick={reset} disabled={code === initialCode} aria-label="Reset" title="Reset">
            <RotateCcw />
            <span className="hidden @md:inline">Reset</span>
          </Button>
          <Button size="sm" variant="primary" onClick={() => start(code)}>
            <Play />
            Run
          </Button>
        </div>
      </div>

      <div className={`grid grid-cols-1 ${stacked ? "" : "@3xl:grid-cols-2"}`}>
        <div className="flex min-w-0 flex-col">
          <PaneTitle>
            <span className="font-mono">{FILE_NAMES[kind]}</span>
          </PaneTitle>
          <div className="flex min-w-0 font-mono text-[0.8125rem] leading-6" style={{ height }}>
            <pre
              ref={gutterRef}
              aria-hidden="true"
              className="w-11 shrink-0 select-none overflow-hidden border-r border-border bg-muted/50 py-3 pr-2.5 text-right text-fg-faint"
            >
              {Array.from({ length: lineCount }, (_, i) => i + 1).join("\n")}
              {"\n\n"}
            </pre>
            <textarea
              aria-label="Code"
              value={code}
              onChange={(e) => edit(e.target.value)}
              onKeyDown={onKeyDown}
              onScroll={(e) => {
                gutterRef.current.scrollTop = e.currentTarget.scrollTop;
              }}
              wrap="off"
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              className="min-w-0 flex-1 resize-none whitespace-pre bg-surface px-3 py-3 text-foreground outline-none focus:bg-background"
            />
          </div>
        </div>

        <div className={`flex min-h-56 min-w-0 flex-col border-t border-border ${stacked ? "" : "@3xl:border-l @3xl:border-t-0"}`}>
          <PaneTitle>{kind === "js" ? "Console" : "Result"}</PaneTitle>

          {kind === "js" ? (
            <div
              role="log"
              aria-label="Console output"
              className="h-0 min-h-0 flex-1 overflow-auto px-4 py-3 font-mono text-[0.8125rem] leading-6"
            >
              {output.map((line, i) => (
                <p key={i} className={`whitespace-pre-wrap break-words ${LEVELS[line.level]}`}>
                  {line.text}
                </p>
              ))}
              {output.length === 0 && (
                <p className="text-fg-subtle">{running ? "Running…" : "Nothing was printed."}</p>
              )}
              {inBrowser && (
                <iframe
                  ref={frameRef}
                  title="Code runner"
                  sandbox="allow-scripts"
                  srcDoc={JS_RUNNER_DOC}
                  onLoad={() => start(run.code)}
                  className="hidden"
                />
              )}
            </div>
          ) : (
            <div className="h-0 min-h-0 flex-1 bg-white">
              {inBrowser && (
                <iframe
                  key={run.id}
                  title="Result of your code"
                  sandbox={WEB_SANDBOX}
                  srcDoc={kind === "css" ? cssDocument(run.code) : webDocument(run.code)}
                  className="size-full"
                />
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

// The small bar naming each half of the editor.
function PaneTitle({ children }) {
  return <p className="border-b border-border bg-muted/50 px-4 py-1.5 text-xs font-medium text-fg-muted">{children}</p>;
}
