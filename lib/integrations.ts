import type { Integration } from "@/lib/store";

export interface IntegrationMeta {
  available: boolean;
  descKey: string;
  href: string;
  id: Integration | "streamelements";
  nameKey: string;
  platformsKey: string;
  presetLabels?: Record<string, string>;
  // Alert categories the integration actually supports. Streamlabs has no
  // "kicks" event (that is Kick's currency, surfaced through Botrix), so
  // its list omits it.
  presetKeys: string[];
}

// Event names follow each provider's own dashboard vocabulary so the studio
// reads like the dashboard the streamer already knows. Providers share the
// same template variables ({name}, {amount}, {message}); only the section
// names differ. Botrix keeps the generic preset names as the default.
const STREAMLABS_PRESET_LABELS = {
  followers: "Follows",
  "gift-sub": "Gifted Subs",
  host: "Hosts",
  subscription: "Subscriptions",
  "tip-donate": "Tips",
} satisfies Record<string, string>;

export const presetLabel = (
  integration: Integration,
  key: string,
  fallback: string
): string => {
  const meta = INTEGRATIONS.find((item) => item.id === integration);

  return meta?.presetLabels?.[key] ?? fallback;
};

export const presetKeysFor = (integration: Integration): string[] =>
  INTEGRATIONS.find((item) => item.id === integration)?.presetKeys ?? [];

// One route per integration. StreamElements is announced but not built yet,
// so it renders a coming-soon page instead of the studio.
export const INTEGRATIONS: IntegrationMeta[] = [
  {
    available: true,
    descKey: "integrations.botrix.desc",
    href: "/botrix",
    id: "botrix",
    nameKey: "integrations.botrix.name",
    platformsKey: "integrations.botrix.platforms",
    presetKeys: [
      "followers",
      "gift-sub",
      "host",
      "kicks",
      "subscription",
      "tip-donate",
    ],
  },
  {
    available: true,
    descKey: "integrations.streamlabs.desc",
    href: "/streamlabs",
    id: "streamlabs",
    nameKey: "integrations.streamlabs.name",
    platformsKey: "integrations.streamlabs.platforms",
    presetKeys: ["followers", "gift-sub", "host", "subscription", "tip-donate"],
    presetLabels: STREAMLABS_PRESET_LABELS,
  },
  {
    available: false,
    descKey: "integrations.streamelements.desc",
    href: "/streamelements",
    id: "streamelements",
    nameKey: "integrations.streamelements.name",
    platformsKey: "integrations.streamelements.platforms",
    presetKeys: [],
  },
];

export const INTEGRATION_IDS: Integration[] = ["botrix", "streamlabs"];

export const AVAILABLE_INTEGRATIONS = INTEGRATIONS.filter(
  (integration) => integration.available
);

export const isIntegrationId = (
  id: Integration | "streamelements"
): id is Integration => id === "botrix" || id === "streamlabs";
