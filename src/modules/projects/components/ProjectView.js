"use client";

import { useRouter } from "next/navigation";
import { ExternalLink, KeyRound, LayoutDashboard, Rocket, RotateCw, Settings, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import BuildLogs from "@/modules/projects/components/BuildLogs";
import DeploymentList from "@/modules/projects/components/DeploymentList";
import EnvVarsCard from "@/modules/projects/components/EnvVarsCard";
import { folderLabel } from "@/modules/projects/components/FolderPicker";
import ProductionCard from "@/modules/projects/components/ProductionCard";
import RootDirectoryCard from "@/modules/projects/components/RootDirectoryCard";
import ShareCard from "@/modules/projects/components/ShareCard";
import GithubIcon from "@/shared/components/GithubIcon";
import Alert from "@/shared/components/ui/alert";
import { Button, ButtonAnchor } from "@/shared/components/ui/button";
import DangerCard from "@/shared/components/ui/danger-card";
import ConfirmDialog from "@/shared/components/ui/dialog";
import { Container, PageHeader } from "@/shared/components/ui/layout";
import SettingsLayout from "@/shared/components/ui/settings-layout";
import { TabPanel, Tabs } from "@/shared/components/ui/tabs";
import { apiRequest } from "@/shared/lib/api-client";

const TABS_ID = "project";
const SECTIONS_ID = "project-settings";
const SECTIONS = [
  { value: "general", label: "General", icon: <SlidersHorizontal /> },
  { value: "variables", label: "Environment variables", icon: <KeyRound /> },
];

// One project, in three tabs:
//   Overview     the live site, its public link and the newest build's log
//   Deployments  every build, with "Make live" to switch back to an older one
//   Settings     General (Root Directory, delete) and environment variables
// While a build waits or runs, the page checks for progress every 1.5 seconds.
export default function ProjectView({
  initialTab,
  initialSection,
  initialProject,
  initialDeployments,
  initialShare,
  initialBuild,
  initialEnvVars,
}) {
  const router = useRouter();
  const [tab, setTab] = useState(initialTab);
  const [section, setSection] = useState(initialSection);
  const [project, setProject] = useState(initialProject);
  // Kept here, not inside their cards: switching tabs rebuilds a card, which
  // would otherwise show what the page loaded with, not what changed since.
  const [share, setShare] = useState(initialShare);
  const [envVars, setEnvVars] = useState(initialEnvVars);
  const [deployments, setDeployments] = useState(initialDeployments);
  const [build, setBuild] = useState(initialBuild); // the newest deployment, with its log and place in line
  const [busy, setBusy] = useState(null); // "redeploy" | "delete"
  const [promoting, setPromoting] = useState(null); // id of the build being made live
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(null); // { text, undoId } after "Make live"
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const latest = deployments[0] ?? null;
  const current = deployments.find((d) => d.id === project.currentDeploymentId) ?? null;
  // The newest deployment. The list says what its status is; the detailed copy
  // adds its log and place in line.
  const shownBuild = latest && build?.id === latest.id ? { ...latest, log: build.log, queue: build.queue } : latest;
  const redeployDisabled = busy !== null || Boolean(latest?.isActive);

  // Keep the tab (and the settings section) in the address, so a refresh or a
  // shared link opens it.
  function showInAddress(nextTab, nextSection) {
    const params = new URLSearchParams();
    if (nextTab !== "overview") params.set("tab", nextTab);
    if (nextTab === "settings" && nextSection !== "general") params.set("section", nextSection);
    const query = params.size ? `?${params}` : "";
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${query}`);
  }

  function changeTab(next) {
    setTab(next);
    showInAddress(next, section);
  }

  function changeSection(next) {
    setSection(next);
    showInAddress("settings", next);
  }

  function showProject(data) {
    setProject(data.project);
    setDeployments(data.deployments);
  }

  async function refreshProject() {
    showProject(await apiRequest(`/api/projects/${project.id}`));
  }

  // Follows the newest build while it waits or runs. A finished build's log
  // already came with the page (or with the last check).
  useEffect(() => {
    if (!latest?.isActive) return;
    let stopped = false;
    let timer;

    async function check() {
      try {
        // One after the other, so the log is never older than the status. Both
        // are shown together: showing "finished" first would stop these checks
        // before the last lines of the log arrived.
        const data = await apiRequest(`/api/projects/${project.id}`);
        const { deployment } = await apiRequest(`/api/deployments/${latest.id}`);
        if (stopped) return;
        setBuild(deployment);
        showProject(data);
        if (deployment.isActive || data.deployments[0]?.isActive) timer = setTimeout(check, 1500);
      } catch {
        if (!stopped) timer = setTimeout(check, 4000); // backend restarting? its builds carry on: try again shortly
      }
    }
    // The page's data is fresh, so the first check waits like the rest. (This
    // also means React running effects twice in development doesn't send
    // every request twice: the first run is cancelled before its timer fires.)
    timer = setTimeout(check, 1500);
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [latest?.id, latest?.isActive, project.id]);

  async function redeploy() {
    setBusy("redeploy");
    setError("");
    setNotice(null);
    try {
      const { deployment } = await apiRequest(`/api/projects/${project.id}/deployments`, { method: "POST" });
      setBuild({ ...deployment, log: "" });
      await refreshProject();
      changeTab("overview"); // where the build's progress shows
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err.message);
    }
    setBusy(null);
  }

  // Makes an older build the live one. `undoable`: offer to switch back.
  async function promote(deployment, { undoable = true } = {}) {
    const previous = current;
    setPromoting(deployment.id);
    setError("");
    try {
      await apiRequest(`/api/projects/${project.id}/deployments/${deployment.id}/promote`, { method: "POST" });
      await refreshProject();
      const commit = deployment.commitSha ? ` from commit ${deployment.commitSha.slice(0, 7)}` : "";
      setNotice({
        text: `Your site now shows the build${commit}.`,
        undoId: undoable && previous ? previous.id : null,
      });
    } catch (err) {
      setError(err.message);
    }
    setPromoting(null);
  }

  async function remove() {
    setBusy("delete");
    setDeleteError("");
    try {
      await apiRequest(`/api/projects/${project.id}`, { method: "DELETE" });
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setDeleteError(err.message);
      setBusy(null);
    }
  }

  const tabs = [
    { value: "overview", label: "Overview", icon: <LayoutDashboard className="max-sm:hidden" /> },
    { value: "deployments", label: "Deployments", icon: <Rocket className="max-sm:hidden" />, count: deployments.length },
    { value: "settings", label: "Settings", icon: <Settings className="max-sm:hidden" /> },
  ];

  return (
    <>
      <PageHeader
        back={{ href: "/dashboard", label: "Overview" }}
        title={project.name}
        description={
          <a
            href={`https://github.com/${project.repoFullName}${project.rootDirectory ? `/tree/${project.branch}/${project.rootDirectory}` : ""}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-foreground"
          >
            <GithubIcon className="size-3.5" />
            {project.repoFullName}
            {project.rootDirectory && <code>{folderLabel(project.rootDirectory)}</code>}
          </a>
        }
        actions={
          <>
            <Button onClick={redeploy} disabled={redeployDisabled}>
              <RotateCw className={busy === "redeploy" || latest?.status === "building" ? "animate-spin" : ""} />
              {latest?.status === "queued" ? "Waiting…" : latest?.status === "building" ? "Building…" : "Redeploy"}
            </Button>
            {current ? (
              <ButtonAnchor variant="primary" href={project.url} target="_blank" rel="noopener noreferrer">
                Visit
                <ExternalLink />
              </ButtonAnchor>
            ) : (
              <Button variant="primary" disabled>
                Visit
                <ExternalLink />
              </Button>
            )}
          </>
        }
        tabs={<Tabs id={TABS_ID} label="Project sections" tabs={tabs} value={tab} onChange={changeTab} />}
      />

      <Container className="flex flex-col gap-6 py-6">
        {error && <Alert>{error}</Alert>}

        <TabPanel id={TABS_ID} value="overview" current={tab} className="flex flex-col gap-6">
          <ProductionCard project={project} current={current} latest={shownBuild} />
          <ShareCard projectId={project.id} live={Boolean(current)} share={share} onShareChange={setShare} />
          {shownBuild && <BuildLogs build={shownBuild} />}
        </TabPanel>

        <TabPanel id={TABS_ID} value="deployments" current={tab} className="flex flex-col gap-6">
          {notice && (
            <Alert tone="info">
              {notice.text}{" "}
              {notice.undoId && (
                <button
                  type="button"
                  onClick={() =>
                    promote(deployments.find((d) => d.id === notice.undoId) ?? { id: notice.undoId }, { undoable: false })
                  }
                  disabled={Boolean(promoting)}
                  className="rounded-sm font-semibold text-foreground transition-opacity hover:opacity-75 disabled:opacity-50"
                >
                  Undo
                </button>
              )}
            </Alert>
          )}
          <DeploymentList deployments={deployments} promoting={promoting} onPromote={(d) => promote(d)} />
        </TabPanel>

        <TabPanel id={TABS_ID} value="settings" current={tab}>
          <SettingsLayout
            id={SECTIONS_ID}
            label="Project settings"
            items={SECTIONS}
            value={section}
            onChange={changeSection}
          >
            <TabPanel id={SECTIONS_ID} value="general" current={section} className="flex flex-col gap-6">
              <RootDirectoryCard
                project={project}
                onSaved={setProject}
                onRedeploy={redeploy}
                redeployDisabled={redeployDisabled}
              />
              <DangerCard
                id="delete-project"
                title="Delete project"
                description="Removes the project, every deployment and its public link, and takes the site offline."
                buttonLabel="Delete project"
                onClick={() => setConfirmDelete(true)}
                disabled={busy !== null}
              />
            </TabPanel>

            <TabPanel id={SECTIONS_ID} value="variables" current={section} className="flex flex-col gap-6">
              <EnvVarsCard
                projectId={project.id}
                variables={envVars}
                onChange={setEnvVars}
                framework={(current ?? latest)?.framework}
                onRedeploy={redeploy}
                redeployDisabled={redeployDisabled}
              />
            </TabPanel>
          </SettingsLayout>
        </TabPanel>
      </Container>

      <ConfirmDialog
        open={confirmDelete}
        onClose={() => {
          setConfirmDelete(false);
          setDeleteError("");
        }}
        onConfirm={remove}
        title={`Delete ${project.name}?`}
        description="Its site goes offline at once, its public link stops working, and every deployment is removed."
        confirmLabel="Delete project"
        confirmText={project.name}
        busy={busy === "delete"}
        error={deleteError}
      />
    </>
  );
}
