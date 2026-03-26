"use client";

import { Check, Clipboard, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

import type { FileNote, IntegrationFile, IntegrationTarget } from "@/data/integrations";

type CodeDisplayPanelProps = {
  integration: IntegrationTarget;
  file: IntegrationFile;
};

export function CodeDisplayPanel({
  integration,
  file,
}: CodeDisplayPanelProps) {
  const [copied, setCopied] = useState(false);

  const lines = useMemo(() => file.content.split("\n"), [file.content]);
  const highlightLines = useMemo(
    () => resolveHighlightLines(lines, file.focusTerms),
    [file.focusTerms, lines],
  );
  const notesByLine = useMemo(
    () => resolveNotes(lines, file.notes ?? []),
    [file.notes, lines],
  );

  const copyFile = async () => {
    await navigator.clipboard.writeText(file.content);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="flex min-h-[540px] flex-col rounded-3xl border border-border bg-card shadow-lg">
      <div className="border-b border-border px-5 py-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  color: integration.accent,
                  backgroundColor: integration.accentSoft,
                }}
              >
                {file.language}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <Sparkles className="h-3.5 w-3.5" />
                {highlightLines.length} highlighted changes
              </span>
            </div>
            <h3 className="mt-3 text-xl font-semibold text-foreground">{file.path}</h3>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
              {file.description}
            </p>
          </div>

          <button
            type="button"
            onClick={copyFile}
            className="inline-flex items-center gap-2 self-start rounded-2xl border border-border bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground transition hover:border-primary/30 hover:bg-card"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Clipboard className="h-4 w-4" />}
            {copied ? "Copied" : "Copy file"}
          </button>
        </div>
      </div>

      <div className="grid gap-5 px-5 py-5 xl:grid-cols-[minmax(0,1fr)_260px]">
        <div className="overflow-hidden rounded-3xl border border-border bg-slate-950 shadow-inner">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="ml-3 text-xs font-medium uppercase tracking-[0.22em] text-slate-400">
              {file.title}
            </span>
          </div>

          <div className="max-h-[720px] overflow-auto">
            <pre className="min-w-full bg-transparent px-0 py-4 text-sm leading-6 text-slate-200">
              {lines.map((line, index) => {
                const lineNumber = index + 1;
                const highlighted = highlightLines.includes(lineNumber);
                const note = notesByLine.get(lineNumber);

                return (
                  <div
                    key={`${file.path}-${lineNumber}`}
                    className="grid grid-cols-[64px_minmax(0,1fr)] items-start gap-4 px-4"
                    style={{
                      backgroundColor: highlighted
                        ? "rgba(16, 185, 129, 0.12)"
                        : "transparent",
                    }}
                  >
                    <span className="select-none pt-0.5 text-right text-xs text-slate-500">
                      {lineNumber}
                    </span>
                    <div className="py-0.5">
                      <code className="whitespace-pre-wrap break-all font-mono text-[13px]">
                        {line || " "}
                      </code>
                      {note ? (
                        <div className="mt-2 inline-flex rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-200">
                          {note}
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </pre>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-border bg-secondary/50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              What changed
            </p>
            <ul className="mt-3 space-y-3 text-sm leading-6 text-muted-foreground">
              {file.focusTerms.map((term) => (
                <li key={term} className="rounded-2xl bg-card px-3 py-2 shadow-sm">
                  <code className="font-mono text-[12px] text-foreground">{term}</code>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-card p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              Placement note
            </p>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{integration.placement}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function resolveHighlightLines(lines: string[], terms: string[]) {
  const resolved = new Set<number>();

  terms.forEach((term) => {
    lines.forEach((line, index) => {
      if (line.includes(term)) {
        resolved.add(index + 1);
      }
    });
  });

  return [...resolved].sort((left, right) => left - right);
}

function resolveNotes(lines: string[], notes: FileNote[]) {
  const resolved = new Map<number, string>();

  notes.forEach((note) => {
    const lineIndex = lines.findIndex((line) => line.includes(note.term));

    if (lineIndex >= 0) {
      resolved.set(lineIndex + 1, note.label);
    }
  });

  return resolved;
}
