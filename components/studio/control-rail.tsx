"use client";

import { BracesIcon } from "lucide-react";
import { useState } from "react";
import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { TEAM_RADIO_CONFIGS } from "@/lib/radio-config";
import { useAppStore } from "@/lib/store";
import type { Integration, RadioSkinMode } from "@/lib/store";

const VariablesPopover = ({ integration }: { integration: Integration }) => {
  const { t } = useTranslation();

  const streamlabsVars = [
    { desc: t("sidebar.varDescName"), name: "{name}" },
    { desc: t("sidebar.varDescText"), name: "{text}" },
    { desc: t("sidebar.varDescMessage"), name: "{message}" },
    { desc: t("sidebar.varDescMessageTemplate"), name: "{messageTemplate}" },
    { desc: t("sidebar.varDescUserMessage"), name: "{userMessage}" },
    { desc: t("sidebar.varDescImg"), name: "{img}" },
  ];

  const botrixVars = [
    { desc: t("sidebar.varDescBotrixName"), name: "{name}" },
    { desc: t("sidebar.varDescBotrixText"), name: "{text}" },
    { desc: t("sidebar.varDescBotrixMessage"), name: "{message}" },
    { desc: t("sidebar.varDescBotrixDisposition"), name: "{disposition}" },
    { desc: t("sidebar.varDescBotrixTransition"), name: "{transition}" },
  ];

  const vars = integration === "streamlabs" ? streamlabsVars : botrixVars;

  return (
    <Popover>
      <PopoverTrigger aria-label={t("sidebar.variablesSectionTitle")}>
        <span className="text-muted-foreground hover:text-foreground flex items-center gap-1 rounded-md px-1.5 py-1 text-xs font-semibold tracking-wide transition">
          <BracesIcon className="size-3.5" />
          {t("sidebar.variablesSectionTitle")}
        </span>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80">
        <p className="text-muted-foreground text-xs leading-relaxed">
          {t("sidebar.variablesSectionDesc")}
        </p>
        <dl className="flex flex-col gap-1">
          {vars.map((v) => (
            <div className="flex items-baseline gap-2" key={v.name}>
              <dt className="text-f1-teal w-30 shrink-0 text-right font-mono text-xs">
                {v.name}
              </dt>
              <dd className="text-muted-foreground text-xs">{v.desc}</dd>
            </div>
          ))}
        </dl>
      </PopoverContent>
    </Popover>
  );
};

const QuickTagButtons = ({
  onInsertAction,
  tags,
}: {
  onInsertAction: (tag: string) => void;
  tags: string[];
}) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-muted-foreground font-mono text-xs">
        {t("sidebar.quickTags")}:
      </span>
      {tags.map((tag) => (
        <button
          className="border-border bg-secondary text-primary hover:border-primary/60 hover:bg-primary/10 rounded border px-2.5 py-1 font-mono text-xs transition"
          key={tag}
          onClick={() => onInsertAction(tag)}
          type="button"
        >
          + {tag}
        </button>
      ))}
    </div>
  );
};

const TemplatesGroup = ({ integration }: { integration: Integration }) => {
  const config = useAppStore((s) => s.integrations[integration]);
  const setDetailTemplate = useAppStore((s) => s.setDetailTemplate);
  const setHeadingTemplate = useAppStore((s) => s.setHeadingTemplate);
  const { t } = useTranslation();

  const quickTags =
    integration === "streamlabs"
      ? ["{messageTemplate}", "{userMessage}", "{name}"]
      : ["{name}", "{text}", "{message}"];

  const detailQuickTags =
    integration === "streamlabs"
      ? ["{amount}", "{name}", "{userMessage}"]
      : ["{text}"];

  const headingLabel =
    integration === "streamlabs"
      ? t("sidebar.messageTemplateLabel")
      : t("sidebar.headingTemplateLabel");

  const headingDesc = t("sidebar.headingTemplateDesc");

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="heading-template-input">{headingLabel}</Label>
        <p className="text-muted-foreground text-xs leading-relaxed">
          {headingDesc}
        </p>
        <QuickTagButtons
          onInsertAction={(tag) =>
            setHeadingTemplate(
              integration,
              config.headingTemplate ? `${config.headingTemplate} ${tag}` : tag
            )
          }
          tags={quickTags}
        />
        <Input
          id="heading-template-input"
          onChange={(e) => setHeadingTemplate(integration, e.target.value)}
          placeholder={
            integration === "streamlabs"
              ? "{messageTemplate}"
              : t("sidebar.headingTemplatePlaceholder")
          }
          type="text"
          value={config.headingTemplate}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="detail-template-input">
          {t("sidebar.detailTemplateLabel")}
        </Label>
        <p className="text-muted-foreground text-xs leading-relaxed">
          {t("sidebar.detailTemplateDesc")}
        </p>
        <QuickTagButtons
          onInsertAction={(tag) =>
            setDetailTemplate(
              integration,
              config.detailTemplate ? `${config.detailTemplate} ${tag}` : tag
            )
          }
          tags={detailQuickTags}
        />
        <Input
          id="detail-template-input"
          onChange={(e) => setDetailTemplate(integration, e.target.value)}
          placeholder={t("sidebar.detailTemplatePlaceholder")}
          type="text"
          value={config.detailTemplate}
        />
      </div>
    </div>
  );
};

const RadioGroupSection = ({ integration }: { integration: Integration }) => {
  const config = useAppStore((s) => s.integrations[integration]);
  const setSkinMode = useAppStore((s) => s.setSkinMode);
  const setSpecificTeam = useAppStore((s) => s.setSpecificTeam);
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label>{t("sidebar.radioSkinLabel")}</Label>
        <p className="text-muted-foreground text-xs leading-relaxed">
          {t("sidebar.radioSkinDesc")}
        </p>
        <Select<RadioSkinMode>
          onValueChange={(mode) => {
            if (mode) {
              setSkinMode(integration, mode);
            }
          }}
          value={config.radioSkinMode}
        >
          <SelectTrigger className="w-full" id="radio-skin-mode">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="specific">
              {t("sidebar.radioSkinSpecific")}
            </SelectItem>
            <SelectItem value="random-all">
              {t("sidebar.radioSkinRandomAll")}
            </SelectItem>
            <SelectItem value="random-selected">
              {t("sidebar.radioSkinRandomSelected")}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {config.radioSkinMode === "specific" && (
        <div className="flex flex-col gap-2">
          <Label>{t("sidebar.teamSkinLabel")}</Label>
          <p className="text-muted-foreground text-xs leading-relaxed">
            {t("sidebar.teamSkinDesc")}
          </p>
          {/* Team pill selector with swatches */}
          <div className="grid grid-cols-3 gap-1.5">
            {Object.entries(TEAM_RADIO_CONFIGS).map(([key, teamConfig]) => {
              const isSelected = config.radioTeam === key;

              return (
                <button
                  aria-pressed={isSelected}
                  className={`flex items-center gap-2 rounded-md border px-2 py-1.5 text-xs font-semibold transition ${
                    isSelected
                      ? "border-primary bg-primary/15 text-foreground"
                      : "border-border bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                  key={key}
                  onClick={() => setSpecificTeam(integration, key)}
                  type="button"
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full border border-white/20 bg-(--team-color)"
                    // SAFETY: cssVars.primary is a team hex color, not a
                    // CSSProperties key; React forwards custom properties.
                    style={
                      {
                        "--team-color": teamConfig.cssVars.primary,
                      } as CSSProperties
                    }
                  />
                  <span className="truncate">{teamConfig.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {config.radioSkinMode === "random-selected" && (
        <AllowedTeamsPicker
          integration={integration}
          selectedSkins={config.selectedRadioSkins}
        />
      )}
    </div>
  );
};

const AllowedTeamsPicker = ({
  integration,
  selectedSkins,
}: {
  integration: Integration;
  selectedSkins: string[];
}) => {
  const setSelectedSkins = useAppStore((s) => s.setSelectedSkins);
  const { t } = useTranslation();

  const checkedSkins = new Set(selectedSkins);

  return (
    <div className="border-border bg-secondary flex flex-col gap-2 rounded-md border p-3">
      <Label>{t("sidebar.allowedTeamsLabel")}</Label>
      <p className="text-muted-foreground text-xs leading-relaxed">
        {t("sidebar.allowedTeamsDesc")}
      </p>
      <div className="grid grid-cols-2 gap-2">
        {Object.entries(TEAM_RADIO_CONFIGS).map(([key, teamConfig]) => {
          const isChecked = checkedSkins.has(key);

          return (
            <label
              className="text-muted-foreground hover:text-foreground flex cursor-pointer items-center gap-2.5 text-sm font-medium"
              key={key}
            >
              <Checkbox
                checked={isChecked}
                onCheckedChange={(checked) => {
                  const nextSkins = checked
                    ? [...selectedSkins, key]
                    : selectedSkins.filter((s) => s !== key);

                  setSelectedSkins(integration, nextSkins);
                }}
              />
              {teamConfig.name}
            </label>
          );
        })}
      </div>
    </div>
  );
};

const AlignmentGroup = ({ integration }: { integration: Integration }) => {
  const config = useAppStore((s) => s.integrations[integration]);
  const setPersistent = useAppStore((s) => s.setPersistent);
  const { t } = useTranslation();

  return (
    <div className="flex items-center gap-2.5">
      <Switch
        checked={config.persistent}
        id="persistent-toggle"
        onCheckedChange={(checked) => setPersistent(integration, checked)}
      />
      <div className="flex flex-col">
        <Label className="cursor-pointer" htmlFor="persistent-toggle">
          {t("sidebar.persistentLabel")}
        </Label>
        <span className="text-muted-foreground text-xs">
          {t("sidebar.persistentDesc")}
        </span>
      </div>
    </div>
  );
};

export const ControlRail = ({
  integration,
  onCopyAction,
  onTriggerAction,
}: {
  integration: Integration;
  onCopyAction: () => void;
  onTriggerAction: () => void;
}) => {
  const config = useAppStore((s) => s.integrations[integration]);
  const copied = useAppStore((s) => s.copied);
  const showCode = useAppStore((s) => s.showCode);
  const setShowCode = useAppStore((s) => s.setShowCode);
  const resetData = useAppStore((s) => s.resetData);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const { t } = useTranslation();

  // Resetting wipes every saved preference, so it asks for a second click
  // to confirm; the armed state clears itself after a few seconds.
  const handleReset = () => {
    if (confirmingReset) {
      resetData();
      setConfirmingReset(false);

      return;
    }

    setConfirmingReset(true);
    window.setTimeout(() => setConfirmingReset(false), 3000);
  };

  const allowsMessage = ["subscription", "tip-donate", "kicks"].includes(
    config.selectedTemplate
  );

  return (
    <div className="bg-card border-border flex flex-col rounded-lg border">
      <div className="px-3 py-1">
        <Accordion defaultValue={["templates"]}>
          <AccordionItem value="templates">
            <div className="flex items-center justify-between pr-1">
              <AccordionTrigger className="flex-1">
                <span className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                  {t("studio.templatesGroup")}
                </span>
              </AccordionTrigger>
              <VariablesPopover integration={integration} />
            </div>
            <AccordionContent>
              <TemplatesGroup integration={integration} />
            </AccordionContent>
          </AccordionItem>

          {allowsMessage && (
            <AccordionItem value="radio">
              <AccordionTrigger>
                <span className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                  {t("studio.radioGroup")}
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <RadioGroupSection integration={integration} />
              </AccordionContent>
            </AccordionItem>
          )}

          <AccordionItem value="alignment">
            <AccordionTrigger>
              <span className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                {t("studio.alignmentGroup")}
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <AlignmentGroup integration={integration} />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* Export actions stay visible below the collapsible groups. */}
      <div className="border-border flex flex-col gap-2 border-t p-4">
        <div className="flex gap-2">
          <Button
            className="flex-1 whitespace-normal"
            disabled={copied}
            onClick={onCopyAction}
            variant={copied ? "outline" : "default"}
          >
            {copied ? t("studio.copied") : t("studio.copy")}
          </Button>
          <Button
            className="flex-1 whitespace-normal"
            onClick={onTriggerAction}
            variant="outline"
          >
            {t("studio.replay")}
          </Button>
        </div>
        <Button
          onClick={() => setShowCode(!showCode)}
          size="sm"
          variant="ghost"
        >
          {showCode ? t("studio.hideCode") : t("studio.showCode")}
        </Button>
        <Button
          onClick={handleReset}
          size="sm"
          variant={confirmingReset ? "destructive" : "ghost"}
        >
          {confirmingReset ? t("studio.resetConfirm") : t("studio.resetData")}
        </Button>
      </div>
    </div>
  );
};
