import { ArrowRight } from "lucide-react";
import { getCurrentUser } from "@/modules/auth/lib/auth.server";
import FrameworkLogos from "@/modules/landing/components/FrameworkLogos";
import LandingHeader from "@/modules/landing/components/LandingHeader";
import { FinalCta, Features, Frameworks, HowItWorks, LandingFooter } from "@/modules/landing/components/LandingSections";
import ProductPreview from "@/modules/landing/components/ProductPreview";
import GithubIcon from "@/shared/components/GithubIcon";
import RingBackdrop from "@/shared/components/RingBackdrop";
import { githubLoginHref } from "@/modules/github/lib/github";
import { ButtonAnchor, ButtonLink } from "@/shared/components/ui/button";

export default async function Home() {
  const user = await getCurrentUser();
  const signedIn = Boolean(user);

  return (
    <div className="flex flex-1 flex-col">
      <LandingHeader signedIn={signedIn} />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <RingBackdrop glow className="-z-10 top-24" />

          <div className="mx-auto flex max-w-6xl flex-col items-center px-5 pb-20 pt-14 text-center sm:px-8 sm:pt-20">
            <h1
              className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight text-balance text-foreground motion-safe:animate-rise-in sm:text-6xl lg:text-7xl"
            >
              Push your code.
              <br />
              <span className="text-fg-muted">Get a live URL.</span>
            </h1>

            <p
              className="mt-5 max-w-xl text-lg text-pretty text-fg-muted motion-safe:animate-rise-in"
              style={{ animationDelay: "120ms" }}
            >
              Connect a GitHub repository and Deploy Hub installs, builds and hosts your web app, with no servers to
              set up.
            </p>

            <div
              className="mt-8 flex w-full flex-col justify-center gap-3 motion-safe:animate-rise-in sm:w-auto sm:flex-row"
              style={{ animationDelay: "180ms" }}
            >
              {signedIn ? (
                <ButtonLink href="/dashboard" variant="primary" size="xl" className="group">
                  Go to dashboard
                  <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                </ButtonLink>
              ) : (
                <>
                  <ButtonLink href="/signup" variant="primary" size="xl" className="group">
                    Start deploying
                    <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                  </ButtonLink>
                  {/* A full page load: GitHub login starts on the server. */}
                  <ButtonAnchor href={githubLoginHref()} size="xl">
                    <GithubIcon />
                    Continue with GitHub
                  </ButtonAnchor>
                </>
              )}
            </div>

            <div className="mt-7 motion-safe:animate-rise-in" style={{ animationDelay: "240ms" }}>
              <FrameworkLogos />
            </div>

            <div className="mt-12 w-full motion-safe:animate-rise-in sm:mt-14" style={{ animationDelay: "300ms" }}>
              <ProductPreview />
            </div>
          </div>
        </section>

        <Frameworks />
        <HowItWorks />
        <Features />
        <FinalCta signedIn={signedIn} />
      </main>

      <LandingFooter />
    </div>
  );
}
