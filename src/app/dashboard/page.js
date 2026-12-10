import { cookies } from "next/headers";
import { requireUser } from "@/modules/auth/lib/auth.server";
import { LAYOUT_COOKIE, readLayout } from "@/modules/dashboard/lib/layout";
import LearnHome from "@/modules/learn/components/LearnHome";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser();
  const layout = readLayout((await cookies()).get(LAYOUT_COOKIE)?.value);
  return <LearnHome name={user.name} initialLayout={layout} />;
}
