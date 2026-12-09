import { redirect } from "next/navigation";
import AuthForm from "@/modules/auth/components/AuthForm";
import { getCurrentUser } from "@/modules/auth/lib/auth.server";
import { githubErrorMessage } from "@/modules/github/lib/github";

export const metadata = { title: "Sign up" };

export default async function SignupPage({ searchParams }) {
  const { github_error: githubError } = await searchParams;

  if (await getCurrentUser()) redirect("/dashboard");

  return (
    <>
      <h1 className="mb-6 text-center text-3xl font-semibold tracking-tight [@media(max-height:640px)]:mb-3">Create your account</h1>
      <AuthForm mode="signup" initialError={githubErrorMessage(githubError) ?? ""} />
    </>
  );
}
