import { requireUser } from "@/modules/auth/lib/auth.server";
import PlaygroundView from "@/modules/learn/components/PlaygroundView";

export const metadata = { title: "Playground" };

export default async function PlaygroundPage() {
  await requireUser();
  return <PlaygroundView />;
}
