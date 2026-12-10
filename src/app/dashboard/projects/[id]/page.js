import ProjectView from "@/modules/projects/components/ProjectView";
import { requireUser } from "@/modules/auth/lib/auth.server";
import { projectTab, settingsSection } from "@/modules/projects/lib/project-tabs";
import { getDeployment, getEnvVars, getProject } from "@/modules/projects/lib/projects.server";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const { project } = await getProject(id);
  return { title: project.name };
}

export default async function ProjectPage({ params, searchParams }) {
  await requireUser();
  const { id } = await params;
  const { tab, section } = await searchParams;
  const [{ project, deployments, share }, envVars] = await Promise.all([getProject(id), getEnvVars(id)]);
  // The newest build comes with its log, so the browser doesn't have to ask for it.
  const latestBuild = deployments[0] ? await getDeployment(deployments[0].id) : null;

  // key: start fresh when switching between projects.
  return (
    <ProjectView
      key={project.id}
      initialTab={projectTab(tab)}
      initialSection={settingsSection(section)}
      initialProject={project}
      initialDeployments={deployments}
      initialShare={share}
      initialBuild={latestBuild}
      initialEnvVars={envVars}
    />
  );
}
