"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, TerminalSquare } from "lucide-react";

import { LiveAvatarPreview } from "@/components/live-avatar-preview";
import type { IntegrationTarget } from "@/data/integrations";

// ─── tiny copy-to-clipboard hook ──────────────────────────────────────────────
function useCopy() {
  const [copied, setCopied] = useState(false);
  function copy(text: string) {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }
  return { copied, copy };
}

// ─── code block (keeps dark bg — matches landing page developer section) ──────
function CodeBlock({ code, language }: { code: string; language: string }) {
  const { copied, copy } = useCopy();
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-slate-950 text-sm shadow-inner">
      {/* toolbar */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
            {language}
          </span>
        </div>
        <button
          onClick={() => copy(code)}
          className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs text-slate-400 transition-colors hover:bg-white/8 hover:text-white"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-5 text-[13px] leading-6 text-slate-300">
        <code>{code}</code>
      </pre>
    </div>
  );
}

// ─── quick-start guide block ──────────────────────────────────────────────────
function GuideRow({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  const { copied, copy } = useCopy();
  return (
    <div className="rounded-2xl border border-border bg-secondary/50 p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {label}
        </p>
        {mono && (
          <button
            onClick={() => copy(value)}
            className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            {copied ? (
              <Check className="h-3 w-3 text-emerald-500" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
          </button>
        )}
      </div>
      <p
        className={`mt-2 break-all text-sm leading-6 text-secondary-foreground ${
          mono ? "font-mono text-[12px]" : ""
        }`}
      >
        {value}
      </p>
    </div>
  );
}

// ─── main page ────────────────────────────────────────────────────────────────
export function ExamplePage({ integration }: { integration: IntegrationTarget }) {
  const mainFile =
    integration.files.find((f) => f.path === integration.defaultFilePath) ??
    integration.files[0];

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* ambient glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[500px]"
        style={{
          background: `radial-gradient(ellipse 70% 40% at 50% -10%, ${integration.accent}14, transparent)`,
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* breadcrumb nav */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <Link
            href="/"
            className="flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Explorer
          </Link>
          <span className="text-border">/</span>
          <Link href="/examples" className="transition-colors hover:text-foreground">
            Examples
          </Link>
          <span className="text-border">/</span>
          <span style={{ color: integration.accent }}>{integration.label}</span>
        </div>

        {/* page header */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <span
            className="inline-flex rounded-full px-4 py-1.5 text-sm font-semibold"
            style={{
              color: integration.accent,
              backgroundColor: `${integration.accent}15`,
            }}
          >
            {integration.label}
          </span>
          <span className="text-muted-foreground">{integration.runtime}</span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {integration.preview.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">
          {integration.summary}
        </p>

        {/* ── main two-column layout ── */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[auto_1fr]">
          {/* left: live avatar */}
          <div className="flex flex-col items-center gap-6">
            <div
              className="w-full rounded-3xl border bg-card p-6 shadow-lg"
              style={{
                borderColor: `${integration.accent}30`,
                boxShadow: `0 32px 80px -24px ${integration.accent}20`,
              }}
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Live avatar
                </p>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
                  style={{
                    color: integration.accent,
                    backgroundColor: `${integration.accent}15`,
                  }}
                >
                  <span
                    className="inline-block h-1.5 w-1.5 animate-pulse rounded-full"
                    style={{ backgroundColor: integration.accent }}
                  />
                  Running
                </span>
              </div>

              <div className="mt-5 flex justify-center">
                <LiveAvatarPreview
                  integrationId={integration.id}
                  accent={integration.accent}
                />
              </div>

              <div
                className="mt-5 h-px w-full"
                style={{
                  background: `linear-gradient(90deg, transparent, ${integration.accent}30, transparent)`,
                }}
              />
              <p className="mt-3 text-center text-xs text-muted-foreground">
                {integration.placement}
              </p>
            </div>
          </div>

          {/* right: quick start */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <TerminalSquare className="h-4 w-4 text-primary" />
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Quick start
              </p>
            </div>

            <GuideRow label="Install" value={integration.installCommand} mono />
            <GuideRow label="Import" value={integration.importSnippet} mono />
            <GuideRow label="Init" value={integration.initSnippet} mono />
            <GuideRow label="Placement" value={integration.placement} />

            {/* numbered steps */}
            <div className="mt-2 space-y-3">
              {integration.steps.map((step, index) => (
                <div
                  key={step}
                  className="flex gap-3 rounded-2xl border border-border bg-card px-4 py-3"
                >
                  <span
                    className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                    style={{
                      color: integration.accent,
                      backgroundColor: `${integration.accent}15`,
                    }}
                  >
                    {index + 1}
                  </span>
                  <p className="text-sm leading-6 text-muted-foreground">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── implementation code ── */}
        <div className="mt-14">
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Implementation
            </p>
            <h2 className="mt-1 text-lg font-semibold text-foreground">
              {mainFile.title}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{mainFile.path}</p>
          </div>
          <CodeBlock code={mainFile.content} language={mainFile.language} />
        </div>

        {/* ── all files strip ── */}
        {integration.files.length > 1 && (
          <div className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              All files in this integration
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {integration.files.map((file) => {
                const isMain = file.path === integration.defaultFilePath;
                return (
                  <div
                    key={file.path}
                    className="rounded-2xl border px-4 py-3"
                    style={{
                      borderColor: isMain
                        ? `${integration.accent}40`
                        : "oklch(0.88 0.005 90)",
                      background: isMain
                        ? `${integration.accent}08`
                        : "oklch(1 0 0)",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {file.path}
                      </span>
                      {isMain && (
                        <span
                          className="rounded-full px-1.5 py-0.5 text-[10px] font-semibold"
                          style={{
                            color: integration.accent,
                            backgroundColor: `${integration.accent}15`,
                          }}
                        >
                          main
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{file.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── footer ── */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
          <Link
            href="/examples"
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All examples
          </Link>
          <Link
            href="/"
            className="text-sm font-medium transition-colors hover:text-foreground"
            style={{ color: integration.accent }}
          >
            Open in explorer →
          </Link>
        </div>
      </div>
    </div>
  );
}
