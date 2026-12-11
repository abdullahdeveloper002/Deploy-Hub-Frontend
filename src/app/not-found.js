import Link from "next/link";
import NotFoundMessage from "@/shared/components/NotFoundMessage";
import Wordmark from "@/shared/components/Wordmark";

export const metadata = { title: "Page not found" };

// Any address outside the dashboard that doesn't exist.
export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-8 sm:px-6">
      <Link href="/" aria-label="Learning Hub, home page">
        <Wordmark className="text-xl" />
      </Link>
      <NotFoundMessage />
    </main>
  );
}
