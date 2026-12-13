"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";

import { GithubIcon } from "@/components/alerts/shared";
import { LOCALES } from "@/lib/alert-utils";
import i18n from "@/lib/i18n";
import { INTEGRATIONS } from "@/lib/integrations";
import { useAppStore } from "@/lib/store";

const LocaleToggle = () => {
  const locale = useAppStore((s) => s.locale);
  const setLocale = useAppStore((s) => s.setLocale);

  return (
    <fieldset className="border-border bg-secondary flex items-center gap-0.5 rounded-md border p-0.5">
      <legend className="sr-only">Language</legend>
      {LOCALES.map((l) => (
        <button
          aria-pressed={locale === l}
          className={`rounded px-2 py-1 font-mono text-xs font-bold tracking-wider uppercase transition ${
            locale === l
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
          key={l}
          onClick={() => {
            setLocale(l);
            i18n.changeLanguage(l).catch(() => {
              /* noop */
            });
          }}
          type="button"
        >
          {l}
        </button>
      ))}
    </fieldset>
  );
};

export const SiteHeader = () => {
  const { t } = useTranslation();
  const pathname = usePathname();

  return (
    <header className="bg-background/85 border-border sticky top-0 z-20 border-b backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link className="flex items-center gap-2.5" href="/">
          <span className="glow-red bg-primary h-2 w-2 animate-pulse rounded-full" />
          <span className="font-heading text-foreground text-sm font-bold tracking-wide uppercase">
            {t("header.title")}
          </span>
        </Link>

        <nav
          aria-label={t("header.primaryNav")}
          className="flex items-center gap-1"
        >
          {INTEGRATIONS.map((integration) => {
            const isActive = pathname === integration.href;

            let dotClass = "bg-muted-foreground/40";

            if (isActive) {
              dotClass = "bg-primary";
            } else if (integration.available) {
              dotClass = "bg-f1-teal";
            }

            return (
              <Link
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold tracking-wide transition ${
                  isActive
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                href={integration.href}
                key={integration.id}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
                {t(integration.nameKey)}
                {!integration.available && (
                  <span className="text-muted-foreground text-xs">
                    {t("integrations.soon")}
                  </span>
                )}
              </Link>
            );
          })}
          <Link
            aria-current={pathname === "/instructions" ? "page" : undefined}
            className={`ml-2 rounded-md px-2.5 py-1.5 text-xs font-semibold tracking-wide transition ${
              pathname === "/instructions"
                ? "bg-secondary text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
            href="/instructions"
          >
            {t("header.instructions")}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <LocaleToggle />
          <a
            aria-label="GitHub Repository"
            className="text-muted-foreground hover:text-foreground transition"
            href="https://github.com/erikenz/race-control-studio"
            rel="noreferrer"
            target="_blank"
          >
            <GithubIcon className="h-4.5 w-4.5" />
          </a>
        </div>
      </div>
    </header>
  );
};
