import type { Metadata } from "next";

import { StudioView } from "@/components/studio/studio-view";

export const metadata: Metadata = {
  description:
    "Configure F1 telemetry-style alert widgets for Botrix and paste them into your Kick, Twitch, YouTube, or Trovo dashboard.",
  title: "Botrix Studio - Race Control Studio",
};

export default function BotrixPage() {
  return <StudioView integration="botrix" />;
}
