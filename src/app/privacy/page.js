import Link from "next/link";
import ThemeCorner from "@/shared/components/ThemeCorner";
import Wordmark from "@/shared/components/Wordmark";

export const metadata = {
  title: "Privacy policy",
  description: "What Learning Hub saves about you, and how to delete it.",
};

// Set NEXT_PUBLIC_CONTACT_EMAIL to show a contact address on this page. Google
// Play asks for one.
const CONTACT = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

const SECTIONS = [
  {
    title: "Using the site without an account",
    text: "You do not need an account. Your progress, your settings (theme, color, language) and the code you write in the playground are saved in your own browser on your device. We never receive them.",
  },
  {
    title: "If you create an account",
    text: "We save your name, your email address, a scrambled version of your password (we never store the password itself) and your learning progress, so it follows you to other devices. We use your email only to log you in.",
  },
  {
    title: "Cookies",
    text: "One cookie keeps you logged in (it is deleted when you log out). Another remembers the language you picked. Nothing is used for ads or tracking.",
  },
  {
    title: "Sharing",
    text: "We do not sell your data, show ads, or share it with anyone. There are no analytics or advertising tools on the site.",
  },
  {
    title: "Children",
    text: "Learning Hub is for learners of all ages, but accounts are meant for people aged 13 and over.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="relative flex flex-1 flex-col">
      <ThemeCorner />
      <main
        className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-5 py-10 sm:px-8"
        dir="ltr"
      >
        <Link
          href="/"
          aria-label="Learning Hub, home page"
          className="self-start"
        >
          <Wordmark className="text-xl" />
        </Link>

        <header>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Privacy policy
          </h1>
          <p className="mt-2 text-sm text-fg-muted">
            What Learning Hub saves about you, in plain words.
          </p>
        </header>

        {SECTIONS.map((section) => (
          <section key={section.title}>
            <h2 className="text-base font-semibold text-foreground">
              {section.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
              {section.text}
            </p>
          </section>
        ))}

        <section>
          <h2 className="text-base font-semibold text-foreground">
            Deleting your data
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
            You can delete your account at any time on the{" "}
            <Link
              href="/delete-account"
              className="font-medium text-brand-fg hover:underline"
            >
              delete account page
            </Link>
            . Your name, email and saved progress are removed right away. Data
            kept in your own browser can be cleared in Settings.
          </p>
        </section>

        {CONTACT && (
          <section>
            <h2 className="text-base font-semibold text-foreground">
              Questions
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
              Write to{" "}
              <a
                href={`mailto:${CONTACT}`}
                className="font-medium text-brand-fg hover:underline"
              >
                {CONTACT}
              </a>
              .
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
