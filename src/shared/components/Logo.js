import Link from "next/link";
import Wordmark from "@/shared/components/Wordmark";

// The Learning Hub logo as a link, for headers and footers.
export default function Logo({ href = "/", onClick, className = "" }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label="Learning Hub"
      className={`flex shrink-0 items-center rounded-sm ${className}`}
    >
      <Wordmark className="text-lg leading-none sm:text-[1.375rem]" />
    </Link>
  );
}
