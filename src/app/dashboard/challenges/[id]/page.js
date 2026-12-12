import { notFound } from "next/navigation";
import challenges, { findChallenge } from "@/content/challenges";
import ChallengeView from "@/modules/learn/components/ChallengeView";

export async function generateMetadata({ params }) {
  const { id } = await params;
  return { title: findChallenge(id)?.title ?? "Page not found" };
}

export default async function ChallengePage({ params }) {
  const { id } = await params;
  const challenge = findChallenge(id);
  if (!challenge) notFound();

  const after = challenges[challenges.indexOf(challenge) + 1];
  return <ChallengeView challenge={challenge} next={after && { id: after.id }} />;
}
