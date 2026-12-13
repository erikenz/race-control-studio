"use client";

import { useTranslation } from "react-i18next";

import { presetKeysFor, presetLabel } from "@/lib/integrations";
import { PRESET_LABELS, useAppStore } from "@/lib/store";
import type { Integration } from "@/lib/store";

// The alert categories as broadcast "grid entries": selecting one loads its
// default templates and fires the replay, like picking an incident to review.
export const AlertTypeBar = ({ integration }: { integration: Integration }) => {
  const config = useAppStore((s) => s.integrations[integration]);
  const loadPreset = useAppStore((s) => s.loadPreset);
  const { t } = useTranslation();

  return (
    <section aria-label={t("sidebar.testPresets")}>
      <p className="text-muted-foreground mb-2.5 text-xs font-semibold tracking-wide uppercase">
        {t("sidebar.testPresets")}
      </p>
      <ul className="border-border bg-card flex flex-wrap gap-1 rounded-md border p-1">
        {presetKeysFor(integration).map((key) => {
          const isActive = config.activePreset === key;

          return (
            <li className="flex-1" key={key}>
              <button
                aria-pressed={isActive}
                className={`w-full rounded px-3 py-2 text-sm font-semibold tracking-wide whitespace-nowrap transition ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
                onClick={() => loadPreset(integration, key)}
                type="button"
              >
                {presetLabel(integration, key, PRESET_LABELS[key] || key)}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
