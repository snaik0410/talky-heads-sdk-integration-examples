"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import type { IntegrationTarget } from "@/data/integrations";

type FrameworkSelectorProps = {
  integrations: IntegrationTarget[];
  activeId: string;
  onChange: (id: string) => void;
};

export function FrameworkSelector({
  integrations,
  activeId,
  onChange,
}: FrameworkSelectorProps) {
  const [query, setQuery] = useState("");

  const activeIntegration = useMemo(
    () => integrations.find((integration) => integration.id === activeId) ?? integrations[0],
    [activeId, integrations],
  );

  const filteredIntegrations = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return integrations;
    }

    return integrations.filter((integration) => {
      return (
        integration.label.toLowerCase().includes(normalizedQuery) ||
        integration.runtime.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [integrations, query]);

  return (
    <section className="rounded-3xl border border-border bg-card p-4 shadow-lg">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            Framework picker
          </p>
          <h2 className="mt-2 text-lg font-semibold text-foreground">
            Pick your stack without scanning everything else
          </h2>
        </div>
        <label className="flex w-full max-w-sm items-center gap-3 rounded-2xl border border-border bg-card px-3 py-2 text-sm text-muted-foreground shadow-sm">
          <Search className="h-4 w-4" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search integration targets"
            className="w-full bg-transparent outline-none placeholder:text-muted-foreground/60"
            placeholder="Search framework"
          />
        </label>
      </div>

      <div className="mt-5 flex flex-wrap gap-2.5">
        {filteredIntegrations.map((integration) => {
          const isActive = integration.id === activeId;

          return (
            <button
              key={integration.id}
              type="button"
              onClick={() => onChange(integration.id)}
              aria-label={`Switch to ${integration.label} integration`}
              className="group rounded-full border px-4 py-2.5 text-left transition-all duration-300"
              style={{
                borderColor: isActive ? integration.accent : "rgba(148, 163, 184, 0.24)",
                background: isActive ? integration.accentSoft : "rgba(255, 255, 255, 0.7)",
                boxShadow: isActive
                  ? `0 16px 36px -26px ${integration.previewGlow}`
                  : "0 10px 28px -24px rgba(15, 23, 42, 0.24)",
              }}
              aria-pressed={isActive}
            >
              <div className="flex items-center gap-2">
                <span
                  className="inline-flex text-sm font-semibold"
                  style={{
                    color: isActive ? integration.accent : "#0f172a",
                  }}
                >
                  {integration.label}
                </span>
                {isActive ? (
                  <span className="text-xs text-muted-foreground">{integration.runtime}</span>
                ) : null}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 rounded-3xl border border-border bg-card/50 p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex rounded-full px-3 py-1 text-xs font-semibold"
            style={{
              color: activeIntegration.accent,
              backgroundColor: activeIntegration.accentSoft,
            }}
          >
            {activeIntegration.label}
          </span>
          <span className="text-sm text-muted-foreground">{activeIntegration.runtime}</span>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
          {activeIntegration.summary}
        </p>
      </div>
    </section>
  );
}
