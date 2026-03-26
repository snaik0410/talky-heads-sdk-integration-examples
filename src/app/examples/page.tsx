import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { integrations } from "@/data/integrations";

export default function ExamplesGallery() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      {/* ambient teal glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[500px] bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,oklch(0.65_0.15_195/0.08),transparent)]" />

      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* nav */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to explorer
        </Link>

        {/* header */}
        <div className="mt-10">
          <span className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
            Talky Heads SDK
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Live framework examples
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
            Each example runs a real Kevin avatar using the exact mounting pattern for
            that framework. Click a card to open the full interactive demo.
          </p>
        </div>

        {/* grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {integrations.map((integration) => (
            <Link
              key={integration.id}
              href={`/examples/${integration.id}`}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-md"
            >
              {/* accent glow on hover */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at 20% 20%, ${integration.accent}10, transparent 60%)`,
                }}
              />

              <div className="relative flex items-start justify-between">
                <span
                  className="inline-flex rounded-full px-3 py-1 text-xs font-semibold"
                  style={{
                    color: integration.accent,
                    backgroundColor: `${integration.accent}15`,
                  }}
                >
                  {integration.label}
                </span>
                <ArrowRight
                  className="h-4 w-4 translate-x-0 text-muted-foreground/40 transition-all duration-200 group-hover:translate-x-1 group-hover:text-foreground"
                />
              </div>

              <p className="relative mt-3 text-sm font-medium text-foreground">
                {integration.runtime}
              </p>
              <p className="relative mt-2 text-sm leading-6 text-muted-foreground">
                {integration.summary}
              </p>

              {/* bottom accent bar */}
              <div
                className="relative mt-5 h-px w-full opacity-40"
                style={{ background: `linear-gradient(90deg, ${integration.accent}, transparent)` }}
              />
              <p
                className="relative mt-3 text-xs font-semibold"
                style={{ color: integration.accent }}
              >
                Open live example →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
