import type { Metadata } from "next";
import Link from "next/link";

import { GithubIcon, sharedStyles } from "@/components/alerts/shared";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  description:
    "Import, customize, and deploy Race Control Studio F1 alert widgets in your Botrix or Streamlabs streaming dashboard.",
  title: "Setup Guide - Race Control Studio",
};

export default function InstructionsPage() {
  return (
    <div className="grid-pattern relative flex min-h-dvh flex-col">
      {/* SAFETY: sharedStyles is the exact widget CSS that OBS receives; the
          guide quotes it so readers see the real output. */}
      {/* oxlint-disable-next-line shadcn/no-inline-styles -- see SAFETY note */}
      <style>{sharedStyles}</style>

      <SiteHeader />

      <div className="z-10 mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 md:gap-8">
          <div className="flex flex-col gap-2 border-b border-border pb-6">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase">
              System documentation
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Streaming platform integration guide
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Step-by-step instructions for importing, customizing, and styling
              your custom Formula 1 incident alert widgets directly inside
              Botrix or Streamlabs.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Botrix Integration Column */}
            <section className="bg-card flex flex-col gap-4 rounded-lg border border-border p-5 shadow-lg md:p-6">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h2 className="flex items-center gap-2 text-base font-bold text-foreground">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  Botrix setup guide
                </h2>
                <span className="rounded-sm bg-primary/10 px-1.5 py-0.5 font-mono text-xs text-primary">
                  Botrix
                </span>
              </div>
              <ol className="list-decimal space-y-3.5 pl-5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                <li>
                  <strong className="text-foreground">Open the studio:</strong>{" "}
                  Go to the{" "}
                  <Link
                    className="text-primary hover:underline"
                    href="/botrix"
                  >
                    Botrix studio
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-foreground">Copy the code:</strong>{" "}
                  Click the{" "}
                  <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs text-primary">
                    Copy widget HTML
                  </code>{" "}
                  button.
                </li>
                <li>
                  <strong className="text-foreground">Open Botrix:</strong>{" "}
                  Navigate to{" "}
                  <strong className="text-foreground">Alerts</strong> in your
                  Botrix dashboard.
                </li>
                <li>
                  <strong className="text-foreground">Enable custom code:</strong>{" "}
                  Turn on the{" "}
                  <strong className="text-primary">Custom Code</strong> toggle.
                </li>
                <li>
                  <strong className="text-foreground">Paste HTML:</strong>{" "}
                  Paste into the{" "}
                  <strong className="text-foreground">HTML</strong> tab. Clear
                  the CSS/JS tabs completely.
                </li>
              </ol>

              <div className="mt-2 flex flex-col gap-2 rounded-md border border-border bg-f1-carbon p-3 font-mono text-xs">
                <span className="font-bold text-primary">
                  Botrix supported variables:
                </span>
                <div className="grid grid-cols-2 gap-1.5 text-muted-foreground">
                  <span>{"{name}"}</span>
                  <span>{"{text}"}</span>
                  <span>{"{message}"}</span>
                  <span>{"{amount}"}</span>
                </div>
              </div>
            </section>

            {/* Streamlabs Integration Column */}
            <section className="bg-card flex flex-col gap-4 rounded-lg border border-border p-5 shadow-lg md:p-6">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h2 className="flex items-center gap-2 text-base font-bold text-foreground">
                  <span className="h-2 w-2 rounded-full bg-f1-teal" />
                  Streamlabs setup guide
                </h2>
                <span className="rounded-sm bg-f1-teal/10 px-1.5 py-0.5 font-mono text-xs text-f1-teal">
                  Streamlabs
                </span>
              </div>
              <ol className="list-decimal space-y-3.5 pl-5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                <li>
                  <strong className="text-foreground">Open the studio:</strong>{" "}
                  Go to the{" "}
                  <Link
                    className="text-primary hover:underline"
                    href="/streamlabs"
                  >
                    Streamlabs studio
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-foreground">Copy widget code:</strong>{" "}
                  Click the{" "}
                  <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs text-f1-teal">
                    Copy widget HTML
                  </code>{" "}
                  button.
                </li>
                <li>
                  <strong className="text-foreground">Open Alert Box:</strong>{" "}
                  Log in to Streamlabs and navigate to{" "}
                  <strong className="text-foreground">Alert Box</strong>.
                </li>
                <li>
                  <strong className="text-foreground">
                    Enable custom HTML/CSS:
                  </strong>{" "}
                  Select your alert category and enable{" "}
                  <strong className="text-f1-teal">Custom HTML/CSS</strong>.
                </li>
                <li>
                  <strong className="text-foreground">Paste & clear CSS:</strong>{" "}
                  Paste the snippet in the{" "}
                  <strong className="text-foreground">HTML</strong> tab and
                  clear the CSS tab.
                </li>
              </ol>

              <div className="mt-2 flex flex-col gap-2 rounded-md border border-border bg-f1-carbon p-3 font-mono text-xs">
                <span className="font-bold text-f1-teal">
                  Streamlabs supported variables:
                </span>
                <div className="grid grid-cols-2 gap-1.5 text-muted-foreground">
                  <span>{"{messageTemplate}"}</span>
                  <span>{"{userMessage}"}</span>
                  <span>{"{img}"}</span>
                  <span>{"{name}"}</span>
                </div>
              </div>
            </section>
          </div>

          <footer className="flex items-center justify-between border-t border-border pt-6 text-xs text-muted-foreground">
            <Link className="hover:text-foreground" href="/">
              ← 
              Back to the studio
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
          </footer>
        </div>
      </div>
    </div>
  );
}
