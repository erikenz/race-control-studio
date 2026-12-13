"use client";

import { useTranslation } from "react-i18next";

import { sharedStyles } from "@/components/alerts/shared";
import { SubAlert } from "@/components/alerts/sub-alert";
import { SiteHeader } from "@/components/site-header";
import { AlertTypeBar } from "@/components/studio/alert-type-bar";
import { ControlRail } from "@/components/studio/control-rail";
import { PreviewStage } from "@/components/studio/preview-stage";
import {
  alertComponents,
  getCombinedBotrixHtml,
  getCombinedStreamlabsHtml,
} from "@/lib/alert-utils";
import { useAppStore } from "@/lib/store";
import type { Integration } from "@/lib/store";

export const StudioView = ({ integration }: { integration: Integration }) => {
  const config = useAppStore((s) => s.integrations[integration]);
  const setCopied = useAppStore((s) => s.setCopied);
  const triggerReplay = useAppStore((s) => s.triggerReplay);
  const { t } = useTranslation();

  const AlertComponent = alertComponents[config.selectedTemplate] || SubAlert;

  const allowsMessage = ["subscription", "tip-donate", "kicks"].includes(
    config.selectedTemplate
  );

  let rawCode = "";

  if (integration === "streamlabs") {
    if (allowsMessage) {
      rawCode = getCombinedStreamlabsHtml(
        config.selectedTemplate,
        config.persistent,
        config.radioSkinMode,
        config.selectedRadioSkins,
        config.radioTeam,
        config.headingTemplate,
        config.detailTemplate
      );
    } else if (alertComponents[config.selectedTemplate]) {
      rawCode = alertComponents[config.selectedTemplate].getStreamlabsHtml(
        config.headingTemplate,
        config.detailTemplate
      );
    }
  } else if (allowsMessage) {
    rawCode = getCombinedBotrixHtml(
      config.selectedTemplate,
      config.persistent,
      config.radioSkinMode,
      config.selectedRadioSkins,
      config.radioTeam,
      config.headingTemplate,
      config.detailTemplate
    );
  } else if (alertComponents[config.selectedTemplate]) {
    rawCode = alertComponents[config.selectedTemplate].getBotrixHtml(
      config.headingTemplate,
      config.detailTemplate
    );
  }

  let compiledCode = rawCode;

  if (config.persistent && !allowsMessage) {
    compiledCode = compiledCode.replace(
      "animation: f1PlayAlert 8s cubic-bezier(0.22, 1, 0.36, 1) forwards !important;",
      "animation: none !important; opacity: 1 !important; clip-path: polygon(0% 0%, 111% 0%, 100% 100%, -11% 100%) !important;"
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(compiledCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2050);
  };

  const handleReplay = () => {
    triggerReplay(integration);
  };

  return (
    <main className="grid-pattern relative flex min-h-dvh flex-col">
      {/* SAFETY: sharedStyles is the exact widget CSS that OBS receives; the
          simulator must render with it to stay faithful to the output. */}
      {/* oxlint-disable-next-line shadcn/no-inline-styles -- see SAFETY note */}
      <style>{sharedStyles}</style>

      <SiteHeader />

      <div className="z-10 mx-auto flex w-full max-w-screen-2xl flex-1 flex-col gap-5 px-4 py-6 sm:px-8">
        <AlertTypeBar integration={integration} />

        <div className="grid flex-1 grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4 xl:col-span-3">
            <ControlRail
              integration={integration}
              onCopyAction={handleCopy}
              onTriggerAction={handleReplay}
            />
          </div>

          <div className="lg:col-span-8 xl:col-span-9">
            <PreviewStage
              AlertComponent={AlertComponent}
              compiledCode={compiledCode}
              integration={integration}
              onCopyAction={handleCopy}
            />
          </div>
        </div>
      </div>

      <span className="sr-only">{t("header.title")}</span>
    </main>
  );
};
