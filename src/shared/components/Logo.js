import Link from "next/link";
import Wordmark from "@/shared/components/Wordmark";

// The Deploy Hub logo as a link, for headers and footers.
export default function Logo({ href = "/", onClick, className = "" }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label="Deploy Hub"
      className={`flex shrink-0 items-center rounded-sm ${className}`}
    >
      <Wordmark className="text-[1.375rem] leading-none" />
    </Link>
  );
}
