"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";

import { GithubIcon } from "@/components/alerts/shared";
import { SiteHeader } from "@/components/site-header";
import { INTEGRATIONS } from "@/lib/integrations";

export const LandingView = () => {
  const { t } = useTranslation();

  return (
    <div className="grid-pattern flex min-h-dvh flex-col">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center gap-10 px-4 py-16 sm:px-6">
        <section className="flex flex-col gap-4">
          <p className="text-primary text-xs font-semibold tracking-widest uppercase">
            {t("landing.eyebrow")}
          </p>
          <h1 className="font-heading text-foreground max-w-3xl text-4xl leading-tight font-bold sm:text-5xl">
            {t("landing.title")}
          </h1>
          <p className="text-muted-foreground max-w-2xl text-base leading-relaxed">
            {t("landing.subtitle")}
          </p>
        </section>

        <section
          aria-label={t("landing.integrationsTitle")}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {INTEGRATIONS.map((integration) => {
            const card = (
              <>
                <div className="flex items-center justify-between">
                  <h2 className="text-foreground text-lg font-bold">
                    {t(integration.nameKey)}
                  </h2>
                  <span
                    className={`rounded-sm px-1.5 py-0.5 font-mono text-xs font-bold uppercase ${
                      integration.available
                        ? "bg-f1-teal/10 text-f1-teal"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {integration.available
                      ? t("integrations.available")
                      : t("integrations.soon")}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {t(integration.descKey)}
                </p>
                <p className="text-muted-foreground/80 font-mono text-xs">
                  {t(integration.platformsKey)}
                </p>
              </>
            );

            const cardClass = `flex flex-col gap-3 rounded-lg border p-5 transition ${
              integration.available
                ? "border-border bg-card hover:border-primary/50"
                : "border-border/50 bg-card/40 opacity-60"
            }`;

            return integration.available ? (
              <Link
                className={cardClass}
                href={integration.href}
                key={integration.id}
              >
                {card}
              </Link>
            ) : (
              <div aria-disabled className={cardClass} key={integration.id}>
                {card}
              </div>
            );
          })}
        </section>

        <section className="border-border grid gap-6 border-t pt-8 sm:grid-cols-3">
          <div className="flex flex-col gap-1">
            <h3 className="text-foreground text-sm font-bold">
              {t("landing.featureSimTitle")}
            </h3>
            <p className="text-muted-foreground text-xs leading-relaxed">
              {t("landing.featureSimDesc")}
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="text-foreground text-sm font-bold">
              {t("landing.featurePlaceholdersTitle")}
            </h3>
            <p className="text-muted-foreground text-xs leading-relaxed">
              {t("landing.featurePlaceholdersDesc")}
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="text-foreground text-sm font-bold">
              {t("landing.featureZeroJsTitle")}
            </h3>
            <p className="text-muted-foreground text-xs leading-relaxed">
              {t("landing.featureZeroJsDesc")}
            </p>
          </div>
        </section>

        <footer className="border-border text-muted-foreground flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-xs">
          <span>{t("landing.footerNote")}</span>
          <div className="flex items-center gap-4">
            <Link className="hover:text-foreground" href="/instructions">
              {t("header.instructions")}
            </Link>
            <a
              aria-label="GitHub Repository"
              className="hover:text-foreground"
              href="https://github.com/erikenz/race-control-studio"
              rel="noreferrer"
              target="_blank"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
};
