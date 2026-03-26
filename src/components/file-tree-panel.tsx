"use client";

import { ChevronDown, ChevronRight, FileCode2, Folder, FolderOpen, Search } from "lucide-react";
import { useMemo } from "react";

import type { IntegrationFile, IntegrationTarget } from "@/data/integrations";
import type { FileTreeNode } from "@/lib/file-tree";

type FileTreePanelProps = {
  integration: IntegrationTarget;
  tree: FileTreeNode[];
  activePath: string;
  expandedFolders: string[];
  search: string;
  onSearchChange: (value: string) => void;
  onToggleFolder: (path: string) => void;
  onSelectFile: (path: string) => void;
};

export function FileTreePanel({
  integration,
  tree,
  activePath,
  expandedFolders,
  search,
  onSearchChange,
  onToggleFolder,
  onSelectFile,
}: FileTreePanelProps) {
  const filteredTree = useMemo(
    () => filterTree(tree, search.trim().toLowerCase()),
    [tree, search],
  );

  return (
    <aside className="flex min-h-[540px] flex-col rounded-3xl border border-border bg-card shadow-lg">
      <div className="border-b border-border p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              Project files
            </p>
            <h3 className="mt-2 text-lg font-semibold text-foreground">
              {integration.label} structure
            </h3>
          </div>
          <span
            className="inline-flex rounded-full px-3 py-1 text-xs font-semibold"
            style={{
              color: integration.accent,
              backgroundColor: integration.accentSoft,
            }}
          >
            {integration.files.length} files
          </span>
        </div>

        <label className="mt-4 flex items-center gap-3 rounded-2xl border border-border bg-secondary px-3 py-2 text-sm text-muted-foreground focus-within:border-primary/30">
          <Search className="h-4 w-4" />
          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label={`Search ${integration.label} files`}
            className="w-full bg-transparent outline-none placeholder:text-muted-foreground/60"
            placeholder="Search files"
          />
        </label>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {filteredTree.length > 0 ? (
          <div className="space-y-1">
            {filteredTree.map((node) => (
              <FileTreeBranch
                key={node.path}
                node={node}
                accent={integration.accent}
                accentSoft={integration.accentSoft}
                depth={0}
                activePath={activePath}
                expandedFolders={expandedFolders}
                forceExpand={Boolean(search.trim())}
                onToggleFolder={onToggleFolder}
                onSelectFile={onSelectFile}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-border bg-secondary/50 p-5 text-sm leading-6 text-muted-foreground">
            No files match <span className="font-medium text-foreground">{search}</span>.
          </div>
        )}
      </div>
    </aside>
  );
}

type BranchProps = {
  node: FileTreeNode;
  accent: string;
  accentSoft: string;
  depth: number;
  activePath: string;
  expandedFolders: string[];
  forceExpand: boolean;
  onToggleFolder: (path: string) => void;
  onSelectFile: (path: string) => void;
};

function FileTreeBranch({
  node,
  accent,
  accentSoft,
  depth,
  activePath,
  expandedFolders,
  forceExpand,
  onToggleFolder,
  onSelectFile,
}: BranchProps) {
  if (node.type === "folder") {
    const isExpanded = forceExpand || expandedFolders.includes(node.path);

    return (
      <div>
        <button
          type="button"
          onClick={() => onToggleFolder(node.path)}
          aria-label={`${isExpanded ? "Collapse" : "Expand"} folder ${node.name}`}
          className="flex w-full items-center gap-2 rounded-2xl px-3 py-2 text-left text-sm text-muted-foreground transition hover:bg-secondary hover:text-foreground"
          style={{ paddingLeft: 12 + depth * 16 }}
        >
          {isExpanded ? (
            <ChevronDown className="h-4 w-4 shrink-0" />
          ) : (
            <ChevronRight className="h-4 w-4 shrink-0" />
          )}
          {isExpanded ? (
            <FolderOpen className="h-4 w-4 shrink-0 text-slate-500" />
          ) : (
            <Folder className="h-4 w-4 shrink-0 text-slate-500" />
          )}
          <span className="truncate font-medium">{node.name}</span>
        </button>

        {isExpanded && node.children ? (
          <div className="mt-1 space-y-1">
            {node.children.map((child) => (
              <FileTreeBranch
                key={child.path}
                node={child}
                accent={accent}
                accentSoft={accentSoft}
                depth={depth + 1}
                activePath={activePath}
                expandedFolders={expandedFolders}
                forceExpand={forceExpand}
                onToggleFolder={onToggleFolder}
                onSelectFile={onSelectFile}
              />
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  const isActive = node.path === activePath;

  return (
    <button
      type="button"
      onClick={() => onSelectFile(node.path)}
      aria-label={`Open file ${node.path}`}
      className="flex w-full items-center gap-3 rounded-2xl border px-3 py-2 text-left transition-all duration-200"
      style={{
        paddingLeft: 28 + depth * 16,
        borderColor: isActive ? accentSoft : "transparent",
        backgroundColor: isActive ? "rgba(248, 250, 252, 1)" : "transparent",
        boxShadow: isActive ? `0 12px 28px -24px ${accentSoft}` : "none",
      }}
    >
      <FileCode2
        className="h-4 w-4 shrink-0"
        style={{ color: isActive ? accent : "#64748b" }}
      />
      <span
        className="truncate text-sm font-medium"
        style={{ color: isActive ? "#0f172a" : "#334155" }}
      >
        {node.name}
      </span>
    </button>
  );
}

function filterTree(nodes: FileTreeNode[], query: string): FileTreeNode[] {
  if (!query) {
    return nodes;
  }

  return nodes.flatMap((node) => {
    if (node.type === "file") {
      return node.path.toLowerCase().includes(query) ? [node] : [];
    }

    const children = filterTree(node.children ?? [], query);

    if (node.path.toLowerCase().includes(query) || children.length > 0) {
      return [{ ...node, children }];
    }

    return [];
  });
}

export function findActiveFile(
  integration: IntegrationTarget,
  activePath: string,
): IntegrationFile {
  return (
    integration.files.find((file) => file.path === activePath) ??
    integration.files.find((file) => file.path === integration.defaultFilePath) ??
    integration.files[0]
  );
}
