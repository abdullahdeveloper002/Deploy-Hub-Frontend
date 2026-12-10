// A command, file name or setting mentioned inside a sentence. (Code that
// stands on its own, like a commit hash or a branch name, is a plain <code>.)
// `wrap`: for values that can be long, like a folder path or a project name.
export default function Code({ wrap = false, children }) {
  return (
    <code className={`rounded-md bg-muted px-1.5 py-0.5 text-foreground ${wrap ? "break-words" : "whitespace-nowrap"}`}>
      {children}
    </code>
  );
}
