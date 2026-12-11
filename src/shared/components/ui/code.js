// A command, file name or setting mentioned inside a sentence. (Code that
// stands on its own, like a commit hash or a branch name, is a plain <code>.)
export default function Code({ children }) {
  return <code className="break-words rounded-md bg-muted px-1.5 py-0.5 text-foreground">{children}</code>;
}
