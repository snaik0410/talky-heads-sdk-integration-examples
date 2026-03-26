"use client";

import { ArrowUpRight, CheckCircle2, CornerDownRight, TerminalSquare } from "lucide-react";
import Link from "next/link";
import { LiveAvatarPreview } from "@/components/live-avatar-preview";

import type { IntegrationTarget } from "@/data/integrations";

type PreviewPanelProps = {
  integration: IntegrationTarget;
};

export function PreviewPanel({ integration }: PreviewPanelProps) {
  return (
    <section className="flex min-h-[540px] flex-col gap-4">
      <div
        className="overflow-hidden rounded-3xl border border-border bg-card shadow-lg"
        style={{
          boxShadow: `0 28px 90px -48px ${integration.previewGlow}`,
        }}
      >
        <div
          className="border-b px-5 py-4"
          style={{
            borderColor: integration.accentSoft,
            background: `linear-gradient(135deg, ${integration.accentSoft}, oklch(1 0 0 / 0.92))`,
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                Live preview
              </p>
              <h3 className="mt-2 text-xl font-semibold text-foreground">
                {integration.preview.title}
              </h3>
            </div>
            <span
              className="inline-flex rounded-full px-3 py-1 text-xs font-semibold"
              style={{
                color: integration.accent,
                backgroundColor: "rgba(255, 255, 255, 0.84)",
              }}
            >
              {integration.preview.status}
            </span>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            {integration.preview.subtitle}
          </p>
          <Link
            href={`/examples/${integration.id}`}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-card/60"
            style={{
              color: integration.accent,
              borderColor: `${integration.accent}50`,
              backgroundColor: `${integration.accent}0a`,
            }}
          >
            Open live example
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="space-y-4 p-5">
          <div className="rounded-3xl border border-border bg-secondary p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                {integration.preview.surfaceLabel}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
            </div>

            <div className="mt-4 rounded-3xl border border-border bg-card p-4 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    {integration.preview.widgetLabel}
                  </p>
                  <h4 className="mt-2 text-lg font-semibold text-foreground">
                    Talky Heads assistant
                  </h4>
                </div>
                <button
                  type="button"
                  className="rounded-full px-3 py-1.5 text-xs font-semibold text-white shadow-sm"
                  style={{ backgroundColor: integration.accent }}
                >
                  {integration.preview.cta}
                </button>
              </div>

              <div className="mt-5 grid gap-4 rounded-3xl bg-slate-950 p-4 text-white">
                <div className="flex items-center justify-between">
                  <LiveAvatarPreview integrationId={integration.id} accent={integration.accent} />
                  <span className="inline-flex items-center gap-1 self-start rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Connected
                  </span>
                </div>

                <div className="grid gap-3">
                  {integration.preview.messages.map((message, index) => (
                    <div
                      key={`${message.role}-${index}`}
                      className="max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-6"
                      style={{
                        justifySelf: message.role === "assistant" ? "start" : "end",
                        backgroundColor:
                          message.role === "assistant"
                            ? "rgba(148, 163, 184, 0.12)"
                            : integration.accentSoft,
                        color: "#e2e8f0",
                        border:
                          message.role === "assistant"
                            ? "1px solid rgba(148, 163, 184, 0.12)"
                            : `1px solid ${integration.accentSoft}`,
                      }}
                    >
                      {message.text}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <span className="text-sm text-slate-400">
                    Ask about API keys, placement, or file changes...
                  </span>
                  <CornerDownRight className="h-4 w-4 text-slate-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-border bg-card p-5 shadow-lg">
        <div className="flex items-center gap-2">
          <TerminalSquare className="h-4 w-4 text-primary" />
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            Quick start
          </p>
        </div>

        <div className="mt-4 space-y-4">
          <GuideBlock label="Install" value={integration.installCommand} mono />
          <GuideBlock label="Import" value={integration.importSnippet} mono />
          <GuideBlock label="Init" value={integration.initSnippet} mono />
          <GuideBlock label="Placement" value={integration.placement} />
        </div>

        <div className="mt-5 space-y-3">
          {integration.steps.map((step, index) => (
            <div key={step} className="flex gap-3 rounded-2xl bg-secondary px-3 py-3">
              <span
                className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                style={{
                  color: integration.accent,
                  backgroundColor: integration.accentSoft,
                }}
              >
                {index + 1}
              </span>
              <p className="text-sm leading-6 text-muted-foreground">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GuideBlock({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-border bg-secondary/50 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </p>
      <p
        className={`mt-2 text-sm leading-6 text-secondary-foreground ${mono ? "font-mono text-[13px]" : ""}`}
      >
        {value}
      </p>
    </div>
  );
}
