"use client";

import { ExternalLink, Link2, Link2Off, RefreshCw, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import Alert from "@/shared/components/ui/alert";
import Badge from "@/shared/components/ui/badge";
import { Button, ButtonAnchor } from "@/shared/components/ui/button";
import { Card, CardBody, CardFooter, CardHeader } from "@/shared/components/ui/card";
import CopyButton from "@/shared/components/ui/copy-button";
import { apiRequest } from "@/shared/lib/api-client";
import { displayUrl, timeAgo } from "@/shared/lib/format";

const OFF = { state: "off", url: null, error: null, since: null, previousUrl: null };

const BADGES = {
  off: { tone: "neutral", label: "Off" },
  starting: { tone: "warning", label: "Connecting…" },
  live: { tone: "success", label: "Sharing" },
  reconnecting: { tone: "warning", label: "Reconnecting…" },
  error: { tone: "danger", label: "Stopped" },
};

// Makes the live site reachable from any computer through a Cloudflare Quick
// Tunnel (free, no account). The backend runs the tunnel, keeps it on across
// restarts and reconnects it when it drops; this card starts, shows and stops it.
export default function ShareCard({ projectId, live, share: value, onShareChange: setShare }) {
  const share = value ?? OFF;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // The backend reconnects on its own, so check back: often while it's
  // (re)connecting, now and then while live (to notice a drop or new address).
  const waiting = share.state === "starting" || share.state === "reconnecting";
  const checkEvery = busy ? null : waiting ? 2500 : share.state === "live" ? 15000 : null;
  useEffect(() => {
    if (!checkEvery) return;
    const timer = setInterval(async () => {
      try {
        setShare((await apiRequest(`/api/projects/${projectId}/share`)).share);
      } catch {
        // backend restarting: try again on the next tick
      }
    }, checkEvery);
    return () => clearInterval(timer);
  }, [checkEvery, projectId, setShare]);

  async function start() {
    setBusy(true);
    setError("");
    setShare({ ...OFF, state: "starting" });
    try {
      setShare((await apiRequest(`/api/projects/${projectId}/share`, { method: "POST" })).share);
    } catch (err) {
      setError(err.message);
      setShare(OFF);
    }
    setBusy(false);
  }

  async function stop() {
    setBusy(true);
    setError("");
    try {
      await apiRequest(`/api/projects/${projectId}/share`, { method: "DELETE" });
      setShare(OFF);
    } catch (err) {
      setError(`Couldn't stop sharing. ${err.message}`);
    }
    setBusy(false);
  }

  const { state, url, previousUrl } = share;
  const badge = BADGES[state] ?? BADGES.off;
  const showsLink = (state === "live" || state === "reconnecting") && url;

  return (
    <Card>
      <CardHeader
        title="Public link"
        action={
          <Badge tone={badge.tone}>
            {state === "live" && <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />}
            {badge.label}
          </Badge>
        }
      />
      <CardBody className="flex flex-col gap-4">
        {error && <Alert>{error}</Alert>}
        {state === "error" && share.error && !error && <Alert>{share.error}</Alert>}

        {state === "live" && previousUrl && (
          <Alert tone="warning">
            <strong className="font-medium">New address.</strong> The old one (
            <span className="break-all font-mono text-xs">{displayUrl(previousUrl)}</span>) no longer works.
          </Alert>
        )}
        {state === "reconnecting" && (
          <Alert tone="warning">Connection dropped. Reconnecting… The link will get a new address.</Alert>
        )}

        {showsLink ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div
              className={`flex min-w-0 flex-1 items-center gap-2 rounded-full border border-border bg-background py-1 pl-4 pr-1.5 ${
                state === "reconnecting" ? "opacity-60" : ""
              }`}
            >
              <Link2 className={state === "live" ? "text-success" : "text-fg-subtle"} />
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-0 flex-1 truncate rounded-full font-mono text-sm text-foreground underline-offset-4 hover:underline"
              >
                {url}
              </a>
              <CopyButton value={url} label="Copy public link" />
            </div>
            <div className="flex shrink-0 gap-2">
              <ButtonAnchor href={url} target="_blank" rel="noopener noreferrer" size="md">
                Open
                <ExternalLink />
              </ButtonAnchor>
              <Button variant="danger" onClick={stop} disabled={busy}>
                <Link2Off />
                Stop sharing
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button variant="primary" onClick={start} disabled={!live || busy || state === "starting"} className="sm:shrink-0">
              {state === "starting" ? (
                <>
                  <RotateCw className="animate-spin" />
                  Connecting to Cloudflare…
                </>
              ) : state === "error" ? (
                <>
                  <RefreshCw />
                  Try again
                </>
              ) : (
                <>
                  <Link2 />
                  Create public link
                </>
              )}
            </Button>
            {/* Why the button is off */}
            {!live && <p className="text-sm text-fg-muted">Needs a successful deployment first.</p>}
          </div>
        )}

        {state === "live" && share.since && (
          <p className="text-xs text-fg-subtle" suppressHydrationWarning>
            Live since {timeAgo(share.since)}
          </p>
        )}
      </CardBody>
      <CardFooter className="block text-xs leading-relaxed">
        Anyone with the link can see the site. It works only while this computer and the backend are running.
      </CardFooter>
    </Card>
  );
}
