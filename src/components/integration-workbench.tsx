"use client";

import { LayoutTemplate, Sparkles, Workflow } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { useMemo, useState } from "react";

import { CodeDisplayPanel } from "@/components/code-display-panel";
import { FileTreePanel, findActiveFile } from "@/components/file-tree-panel";
import { FrameworkSelector } from "@/components/framework-selector";
import { PreviewPanel } from "@/components/preview-panel";
import { integrations } from "@/data/integrations";
import { buildFileTree, collectFolderPaths } from "@/lib/file-tree";

export function IntegrationWorkbench() {
  const [activeIntegrationId, setActiveIntegrationId] = useState(integrations[0].id);
  const activeIntegration = useMemo(
    () =>
      integrations.find((integration) => integration.id === activeIntegrationId) ??
      integrations[0],
    [activeIntegrationId],
  );

  const tree = useMemo(
    () => buildFileTree(activeIntegration.files),
    [activeIntegration.files],
  );

  const [activeFilePath, setActiveFilePath] = useState(activeIntegration.defaultFilePath);
  const [expandedFolders, setExpandedFolders] = useState<string[]>(() =>
    collectFolderPaths(buildFileTree(integrations[0].files)),
  );
  const [search, setSearch] = useState("");

  const activeFile = findActiveFile(activeIntegration, activeFilePath);

  const toggleFolder = (path: string) => {
    setExpandedFolders((current) =>
      current.includes(path)
        ? current.filter((item) => item !== path)
        : [...current, path],
    );
  };

  const handleIntegrationChange = (integrationId: string) => {
    const nextIntegration =
      integrations.find((integration) => integration.id === integrationId) ??
      integrations[0];

    setActiveIntegrationId(nextIntegration.id);
    setActiveFilePath(nextIntegration.defaultFilePath);
    setExpandedFolders(collectFolderPaths(buildFileTree(nextIntegration.files)));
    setSearch("");
  };

  return (
    <div className="relative overflow-hidden">
      {/* Ambient teal glow — matches landing page */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[500px] bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,oklch(0.65_0.15_195/0.08),transparent)]" />

      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        {/* Hero card */}
        <section className="overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-lg sm:p-8">
          <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr] xl:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  <Sparkles className="h-3.5 w-3.5 text-primary" />
                  Talky Heads SDK integration explorer
                </div>
                <Link
                  href="/examples"
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/15"
                >
                  View live examples →
                </Link>
              </div>
              <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Production-grade integration docs with a live avatar playground.
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">
                Explore one framework at a time, inspect the exact files that
                change, and preview how the talking assistant feels inside a
                real chat or support experience.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <MetricCard
                icon={<Workflow className="h-4 w-4" />}
                label="Supported paths"
                value={`${integrations.length}`}
                caption="React, Next.js, Python, mobile, and more"
              />
              <MetricCard
                icon={<LayoutTemplate className="h-4 w-4" />}
                label="Synchronized panels"
                value="3"
                caption="File tree, code walkthrough, and preview"
              />
              <MetricCard
                icon={<Sparkles className="h-4 w-4" />}
                label="Active target"
                value="1"
                caption="Only one stack shown at a time for clarity"
              />
            </div>
          </div>
        </section>

        <FrameworkSelector
          integrations={integrations}
          activeId={activeIntegration.id}
          onChange={handleIntegrationChange}
        />

        <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)_360px]">
          <FileTreePanel
            integration={activeIntegration}
            tree={tree}
            activePath={activeFile.path}
            expandedFolders={expandedFolders}
            search={search}
            onSearchChange={setSearch}
            onToggleFolder={toggleFolder}
            onSelectFile={setActiveFilePath}
          />
          <CodeDisplayPanel integration={activeIntegration} file={activeFile} />
          <PreviewPanel integration={activeIntegration} />
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  icon,
  label,
  value,
  caption,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  caption: string;
}) {
  return (
    <div className="rounded-3xl border border-border bg-secondary/50 p-4 shadow-sm">
      <div className="flex items-center gap-2 text-primary">{icon}</div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-2 text-3xl font-semibold text-foreground">{value}</p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{caption}</p>
    </div>
  );
}
