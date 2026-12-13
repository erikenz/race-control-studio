import type { Metadata } from "next";

import { ComingSoonView } from "@/components/coming-soon-view";

export const metadata: Metadata = {
  description:
    "StreamElements support for Race Control Studio is on the way. Follow the repository for release updates.",
  title: "StreamElements - Race Control Studio",
};

export default function StreamelementsPage() {
  return <ComingSoonView />;
}
