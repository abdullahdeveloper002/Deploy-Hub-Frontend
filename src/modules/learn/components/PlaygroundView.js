"use client";

import { useState, useSyncExternalStore } from "react";
import CodeEditor from "@/modules/learn/components/CodeEditor";
import { useLearnerId } from "@/modules/learn/lib/progress";
import { Container, PageHeader, Skeleton } from "@/shared/components/ui/layout";
import SegmentedControl from "@/shared/components/ui/segmented";

const MODES = [
  { value: "web", label: "Web page" },
  { value: "js", label: "JavaScript" },
];

const STARTERS = {
  web: `<style>
  h1 { color: #2f6b4f; }
</style>

<h1>Your page</h1>
<p>Write any HTML, CSS and JavaScript here.</p>
<button onclick="alert('It works!')">Click me</button>`,
  js: `const names = ["Ada", "Grace", "Linus"];

for (const name of names) {
  console.log(\`Hello, \${name}!\`);
}`,
};

const never = () => () => {};

// An empty page to experiment in. What you type is kept in this browser.
export default function PlaygroundView() {
  const userId = useLearnerId();
  const [mode, setMode] = useState("web");
  // The saved draft is only known in the browser.
  const inBrowser = useSyncExternalStore(
    never,
    () => true,
    () => false,
  );

  return (
    <>
      <PageHeader
        title="Playground"
        actions={<SegmentedControl label="Language" options={MODES} value={mode} onChange={setMode} />}
      />
      <Container className="py-6">
        {inBrowser ? (
          <Editor key={mode} mode={mode} storageKey={`learn-playground:${userId}:${mode}`} />
        ) : (
          <Skeleton className="h-96 rounded-lg" />
        )}
      </Container>
    </>
  );
}

function Editor({ mode, storageKey }) {
  const [draft] = useState(() => {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  });

  function save(code) {
    try {
      localStorage.setItem(storageKey, code);
    } catch {}
  }

  return (
    <CodeEditor
      title="Your code"
      kind={mode}
      initialCode={STARTERS[mode]}
      startCode={draft ?? STARTERS[mode]}
      onChange={save}
    />
  );
}
