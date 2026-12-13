"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";

import { SiteHeader } from "@/components/site-header";

export const ComingSoonView = () => {
  const { t } = useTranslation();

  return (
    <div className="grid-pattern flex min-h-dvh flex-col">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-start justify-center gap-5 px-4 py-16 sm:px-6">
        <p className="font-mono text-xs font-bold tracking-widest text-f1-teal uppercase">
          {t("integrations.soon")}
        </p>
        <h1 className="text-4xl font-bold text-foreground">
          {t("streamelements.title")}
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
          {t("streamelements.desc")}
        </p>
        <div className="flex gap-3">
          <Link className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90" href="/botrix">
            {t("landing.ctaBotrix")}
          </Link>
          <Link className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-secondary" href="/streamlabs">
            {t("landing.ctaStreamlabs")}
          </Link>
        </div>
      </main>
    </div>
  );
};
