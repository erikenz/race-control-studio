import type { Metadata } from "next";

import { LandingView } from "@/components/landing-view";

export const metadata: Metadata = {
  description:
    "Configure and style premium Formula 1 telemetry overlay alerts for Kick, Twitch, and YouTube streams.",
  title: "Race Control Studio - Custom Kick Stream Overlay Alerts",
};

export default function Page() {
  return <LandingView />;
}
