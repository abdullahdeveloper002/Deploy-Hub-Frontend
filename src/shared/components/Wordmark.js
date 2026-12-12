// The Learning Hub logo: the name set as one lowercase word, ending in a green
// dot. It takes its size from `className` (the dot scales with the text). The
// browser tab and phone icons show just the dot (app/icon.svg, favicon.ico,
// apple-icon.png).
export default function Wordmark({ className = "" }) {
  return (
    <span dir="ltr" className={`inline-flex items-baseline whitespace-nowrap font-heading font-bold tracking-tight text-foreground ${className}`}>
      learninghub
      <span aria-hidden="true" className="ml-[0.1em] size-[0.3em] shrink-0 rounded-full bg-brand" />
    </span>
  );
}
