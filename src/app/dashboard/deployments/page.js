import { Plus } from "lucide-react";
import { requireUser } from "@/modules/auth/lib/auth.server";
import DeploymentsTable from "@/modules/projects/components/DeploymentsTable";
import { getDeployments } from "@/modules/projects/lib/projects.server";
import { ButtonLink } from "@/shared/components/ui/button";
import { Container, PageHeader } from "@/shared/components/ui/layout";

export const metadata = { title: "Deployments" };

export default async function DeploymentsPage({ searchParams }) {
  await requireUser();
  // "?status=error" opens the page with that filter already picked.
  const { status } = await searchParams;
  const deployments = await getDeployments();

  return (
    <>
      <PageHeader
        title="Deployments"
        actions={
          // Wide screens have this button in the sidebar.
          <ButtonLink variant="primary" href="/dashboard/new" className="lg:hidden">
            <Plus />
            New project
          </ButtonLink>
        }
      />
      <Container className="py-6">
        {/* key: a link to another filter on this same page starts the table fresh */}
        <DeploymentsTable key={status ?? "all"} deployments={deployments} initialStatus={status} />
      </Container>
    </>
  );
}
