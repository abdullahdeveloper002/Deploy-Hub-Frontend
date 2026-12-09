import Link from "next/link";

// The Deploy Hub name, for headers and footers. Text only: no picture logo.
export default function Logo({ href = "/", onClick, className = "" }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`flex shrink-0 items-center whitespace-nowrap rounded-full font-heading text-xl font-semibold tracking-tight text-foreground ${className}`}
    >
      Deploy Hub
    </Link>
  );
}
