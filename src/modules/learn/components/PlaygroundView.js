"use client";

import { useState, useSyncExternalStore } from "react";
import CodeEditor from "@/modules/learn/components/CodeEditor";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import { Container, PageHeader, Skeleton } from "@/shared/components/ui/layout";
import Dropdown from "@/shared/components/ui/dropdown";

// The value is also how a draft is saved, so keep "web" and "js" as they are.
const LANGUAGES = [
  { value: "web", label: "HTML", icon: <CourseIcon id="html" /> },
  { value: "css", label: "CSS", icon: <CourseIcon id="css" /> },
  { value: "js", label: "JavaScript", icon: <CourseIcon id="javascript" /> },
  { value: "py", label: "Python", icon: <CourseIcon id="python" /> },
  { value: "react", label: "React", icon: <CourseIcon id="react" /> },
];

const STARTERS = {
  web: `<style>
  h1 { color: #2f6b4f; }
</style>

<h1>Your page</h1>
<p>Write any HTML, CSS and JavaScript here.</p>
<button onclick="alert('It works!')">Click me</button>`,
  css: `/* Style the page on the right. It has:
   h1, .card (h2, p, button) and ul li */
h1 {
  color: #2f6b4f;
}

.card {
  padding: 16px;
  border: 1px solid #ccd5cf;
  border-radius: 12px;
}

button {
  padding: 8px 14px;
  border: 0;
  border-radius: 8px;
  background: #2f6b4f;
  color: white;
}`,
  js: `const names = ["Muhammad Abdullah", "Grace", "Linus"];

for (const name of names) {
  console.log(\`Hello, \${name}!\`);
}`,
  py: `names = ["Muhammad Abdullah", "Grace", "Linus"]

for name in names:
    print(f"Hello, {name}!")`,
  react: `import { useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Your React app</h1>
      <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
};

const never = () => () => {};

// An empty page to experiment in. What you type is kept in this browser.
export default function PlaygroundView() {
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
        actions={<Dropdown label="Language" options={LANGUAGES} value={mode} onChange={setMode} />}
      />
      <Container className="py-6">
        {inBrowser ? (
          <Editor key={mode} mode={mode} storageKey={`learn-playground:${mode}`} />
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
      // The same height for every language, so switching doesn't move things.
      fixedHeight="max(18rem, calc(100dvh - 18.5rem))"
    />
  );
}
