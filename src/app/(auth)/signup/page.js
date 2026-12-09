import { redirect } from "next/navigation";
import AuthForm from "@/modules/auth/components/AuthForm";
import { getCurrentUser } from "@/modules/auth/lib/auth.server";
import { githubErrorMessage } from "@/modules/github/lib/github";

export const metadata = { title: "Sign up" };

export default async function SignupPage({ searchParams }) {
  const { github_error: githubError } = await searchParams;

  if (await getCurrentUser()) redirect("/dashboard");

  return (
    <AuthForm mode="signup" initialError={githubErrorMessage(githubError) ?? ""} />
  );
}
