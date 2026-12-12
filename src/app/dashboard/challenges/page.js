import challenges from "@/content/challenges";
import ChallengeList from "@/modules/learn/components/ChallengeList";

export const metadata = { title: "Challenges" };

export default function ChallengesPage() {
  // Only the names go to the list; each challenge loads its own page.
  return <ChallengeList challenges={challenges.map(({ id, course, title }) => ({ id, course, title }))} />;
}
