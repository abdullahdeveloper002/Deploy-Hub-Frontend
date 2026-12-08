import { redirect } from "next/navigation";
import AuthForm from "@/modules/auth/components/AuthForm";
import { getCurrentUser, safeRedirectPath } from "@/modules/auth/lib/auth.server";
import { githubErrorMessage } from "@/modules/github/lib/github";

export const metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }) {
  const { next, github_error: githubError } = await searchParams;
  const redirectTo = safeRedirectPath(next);

  if (await getCurrentUser()) redirect(redirectTo);

  return (
    <>
      <h1 className="mb-6 text-center text-3xl font-semibold tracking-tight [@media(max-height:640px)]:mb-3">Welcome back</h1>
      <AuthForm mode="login" redirectTo={redirectTo} initialError={githubErrorMessage(githubError) ?? ""} />
    </>
  );
}
