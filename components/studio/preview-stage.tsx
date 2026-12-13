"use client";

import { useEffect, useRef, useState } from "react";
import type { ComponentType, CSSProperties } from "react";
import { useTranslation } from "react-i18next";

import { RadioAlert } from "@/components/alerts/radio-alert";
import type { AlertProps } from "@/components/alerts/shared";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { BG_CLASSES, resolveHeading } from "@/lib/alert-utils";
import { presetLabel } from "@/lib/integrations";
import { PRESET_LABELS, TEST_VALUES, useAppStore } from "@/lib/store";
import type { Integration } from "@/lib/store";

// Five red lights, lit one by one — the broadcast "lights out" moment that
// plays whenever the alert replay is triggered. Stagger delays come from
// .start-light:nth-child rules in globals.css.
const StartLights = ({ triggerKey }: { triggerKey: number }) => (
  <div aria-hidden className="flex items-center gap-1" key={triggerKey}>
    {[0, 1, 2, 3, 4].map((light) => (
      <span
        className="start-light bg-f1-red h-1.5 w-1.5 rounded-full"
        key={light}
      />
    ))}
  </div>
);

const StageViewport = ({
  AlertComponent,
  integration,
}: {
  AlertComponent: ComponentType<AlertProps>;
  integration: Integration;
}) => {
  const config = useAppStore((s) => s.integrations[integration]);
  const showGrid = useAppStore((s) => s.showGrid);

  const heading = resolveHeading(
    config.headingTemplate,
    TEST_VALUES.name,
    TEST_VALUES.text,
    TEST_VALUES.message,
    TEST_VALUES.amount,
    integration
  );

  const resolvedDetail = resolveHeading(
    config.detailTemplate,
    TEST_VALUES.name,
    TEST_VALUES.text,
    TEST_VALUES.message,
    TEST_VALUES.amount,
    integration
  );

  const bgClass = BG_CLASSES[config.bgColor] || "bg-f1-carbon";

  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(0.35);

  useEffect(() => {
    const updateScale = () => {
      if (containerRef.current) {
        const width = containerRef.current.clientWidth;

        if (width > 0) {
          setScale(width / 1920);
        }
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const allowsMessage = ["subscription", "tip-donate", "kicks"].includes(
    config.selectedTemplate
  );

  const showRadio = allowsMessage && TEST_VALUES.message.trim() !== "";

  return (
    <div
      className={`border-border relative aspect-video w-full overflow-hidden rounded-lg border shadow-2xl transition-all duration-300 ${bgClass}`}
      ref={containerRef}
    >
      {/* Scaled 1920x1080 OBS Canvas Stage (w-480/h-270 = 1920/1080px at the 4px base) */}
      <div
        className={`stage-canvas pointer-events-none absolute top-0 left-0 h-270 w-480 ${config.persistent ? "stage-persistent" : ""}`}
        // SAFETY: CSS custom properties are not in CSSProperties' known keys;
        // React forwards them verbatim to the style attribute.
        style={{ "--stage-scale": scale } as CSSProperties}
      >
        {/* Calibration lines */}
        {showGrid && (
          <div className="pointer-events-none absolute inset-0 z-10">
            <div className="absolute top-1/2 right-0 left-0 h-px border-t border-dashed border-white/10 bg-white/20" />
            <div className="absolute top-0 bottom-0 left-1/2 w-px border-l border-dashed border-white/10 bg-white/20" />
            <div className="pointer-events-none absolute top-1/4 right-1/4 bottom-1/4 left-1/4 rounded border border-dashed border-white/5" />
          </div>
        )}

        {/* Scanlines / Television Effect overlay */}
        <div className="scanlines-overlay pointer-events-none absolute inset-0 z-20" />

        {/* Render stage */}
        <div className="pointer-events-auto relative z-10 h-full w-full">
          {config.triggerKey > 0 && (
            <div className="h-full w-full" key={config.triggerKey}>
              {/* Standard F1 Race Control Alert (Top Center - 40px top) */}
              <div className="pointer-events-none absolute inset-0 flex items-start justify-center pt-10">
                <div className="pointer-events-auto">
                  <AlertComponent
                    heading={heading}
                    name={TEST_VALUES.name}
                    text={resolvedDetail}
                  />
                </div>
              </div>

              {/* Radio Alert (Bottom Right - 80px bottom & right) */}
              {showRadio && (
                <div className="pointer-events-none absolute inset-0 flex items-end justify-end pr-20 pb-20">
                  <div className="pointer-events-auto">
                    <RadioAlert
                      message={TEST_VALUES.message}
                      name={TEST_VALUES.name}
                      team={config.activePreviewTeam}
                      text={TEST_VALUES.message}
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const PreviewStage = ({
  AlertComponent,
  compiledCode,
  integration,
  onCopyAction,
}: {
  AlertComponent: ComponentType<AlertProps>;
  compiledCode: string;
  integration: Integration;
  onCopyAction: () => void;
}) => {
  const { t } = useTranslation();
  const config = useAppStore((s) => s.integrations[integration]);
  const setBgColor = useAppStore((s) => s.setBgColor);
  const showCode = useAppStore((s) => s.showCode);
  const showGrid = useAppStore((s) => s.showGrid);
  const setShowGrid = useAppStore((s) => s.setShowGrid);

  const alertLabel = presetLabel(
    integration,
    config.selectedTemplate,
    PRESET_LABELS[config.selectedTemplate] || config.selectedTemplate
  );

  return (
    <section className="flex flex-col gap-3">
      {/* Session status strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="bg-f1-teal h-2 w-2 animate-pulse rounded-full" />
          <h2 className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
            1920×1080
          </h2>
          <span className="bg-primary/10 text-primary rounded-sm px-1.5 py-0.5 font-mono text-xs font-bold tracking-wider uppercase">
            {alertLabel}
          </span>
        </div>
        <StartLights triggerKey={config.triggerKey} />
      </div>

      {/* Stage controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <fieldset className="border-border bg-secondary flex items-center gap-0.5 rounded-md border p-0.5">
          <legend className="sr-only">{t("preview.bgLabel")}</legend>
          {(["chroma", "grid", "black"] as const).map((bg) => (
            <button
              aria-pressed={config.bgColor === bg}
              className={`rounded px-2.5 py-1 font-mono text-xs font-bold uppercase transition ${
                config.bgColor === bg
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              key={bg}
              onClick={() => setBgColor(integration, bg)}
              type="button"
            >
              {t(
                `preview.bg${bg.charAt(0).toUpperCase() + bg.slice(1)}` as const
              )}
            </button>
          ))}
        </fieldset>

        <div className="flex items-center gap-2">
          <Switch
            aria-label={t("preview.alignmentGrid")}
            checked={showGrid}
            id="grid-toggle"
            onCheckedChange={setShowGrid}
          />
          <Label className="cursor-pointer select-none" htmlFor="grid-toggle">
            {t("preview.alignmentGrid")}
          </Label>
        </div>
      </div>

      <StageViewport
        AlertComponent={AlertComponent}
        integration={integration}
      />

      {/* Code Inspection Area */}
      {showCode && (
        <div className="bg-card border-border relative flex flex-col gap-3 rounded-lg border p-4 shadow-inner">
          <div className="border-border flex items-center justify-between border-b pb-2">
            <span className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
              {t("codePanel.title")}
            </span>
            <button
              className="text-primary font-mono text-xs font-bold tracking-widest uppercase hover:opacity-80"
              onClick={onCopyAction}
              type="button"
            >
              {t("codePanel.copyBtn")}
            </button>
          </div>
          <pre className="border-border bg-f1-carbon text-f1-offwhite max-h-75 scrollbar-thin overflow-x-auto rounded-md border p-3 font-mono text-xs">
            <code>{compiledCode}</code>
          </pre>
        </div>
      )}
    </section>
  );
};
