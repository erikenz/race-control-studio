import type { Metadata } from "next";

import AlertPreviewPage from "@/app/page.client";

export const metadata: Metadata = {
  description:
    "Configure and style premium Formula 1 telemetry overlay alerts for Kick, Twitch, and YouTube streams.",
  title: "Race Control Studio - Custom Kick Stream Overlay Alerts",
};

export default function Page() {
  // Standard Next.js server page rendering a client component; the react-doctor
  // rule misreads the `.client` module suffix. Resolved by the console refactor.
  // oxlint-disable-next-line react-doctor/react-router-no-client-module-in-server-render
  return <AlertPreviewPage />;
}
