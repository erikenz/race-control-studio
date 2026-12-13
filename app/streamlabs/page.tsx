import type { Metadata } from "next";

import { StudioView } from "@/components/studio/studio-view";

export const metadata: Metadata = {
  description:
    "Configure F1 telemetry-style alert widgets for the Streamlabs Alert Box custom HTML/CSS slot.",
  title: "Streamlabs Studio - Race Control Studio",
};

export default function StreamlabsPage() {
  return <StudioView integration="streamlabs" />;
}
