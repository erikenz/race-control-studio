import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { INTEGRATION_IDS, presetKeysFor } from "@/lib/integrations";

import { TEAM_RADIO_CONFIGS } from "./radio-config";

// --- Types ---

export type RadioSkinMode = "specific" | "random-all" | "random-selected";

// One integration per route. StreamElements is a route stub for now, so it
// carries no configuration yet; these are the two with widget output.
export type Integration = "botrix" | "streamlabs";

interface PresetData {
  detailTemplate: string;
  headingTemplate: string;
  message: string;
  name: string;
  template: string;
  text: string;
}

// Everything that belongs to one integration's configuration. Each route
// gets its own slice, persisted independently.
interface IntegrationConfig {
  activePreset: string;
  activePreviewTeam: string;
  bgColor: string;
  detailTemplate: string;
  headingTemplate: string;
  persistent: boolean;
  radioSkinMode: RadioSkinMode;
  radioTeam: string;
  selectedRadioSkins: string[];
  selectedTemplate: string;
  triggerKey: number;
}

interface AppState {
  copied: boolean;
  integrations: Record<Integration, IntegrationConfig>;
  locale: string;
  showCode: boolean;
  showGrid: boolean;
}

interface AppActions {
  loadPreset: (integration: Integration, presetType: string) => void;
  resetData: () => void;
  setBgColor: (integration: Integration, color: string) => void;
  setCopied: (copied: boolean) => void;
  setDetailTemplate: (integration: Integration, template: string) => void;
  setHeadingTemplate: (integration: Integration, template: string) => void;
  setLocale: (locale: string) => void;
  setPersistent: (integration: Integration, persistent: boolean) => void;
  setSelectedSkins: (integration: Integration, skins: string[]) => void;
  setShowCode: (show: boolean) => void;
  setShowGrid: (show: boolean) => void;
  setSkinMode: (integration: Integration, mode: RadioSkinMode) => void;
  setSpecificTeam: (integration: Integration, team: string) => void;
  triggerReplay: (integration: Integration) => void;
}

export type AppStore = AppState & AppActions;

// --- Presets ---

// oxlint-disable-next-line anti-slop/no-known-value-widening -- legacy preset map, reworked by the console refactor
export const LOCALIZED_PRESETS: Record<string, Record<string, PresetData>> = {
  en: {
    followers: {
      detailTemplate: "Thanks for the follow!",
      headingTemplate: "{name} is now following!",
      message: "",
      name: "Test_User",
      template: "followers",
      text: "Thanks for the follow!",
    },
    "gift-sub": {
      detailTemplate: "Thank you for the gift!",
      headingTemplate: "{name} sent a gift sub!",
      message: "",
      name: "Test_User",
      template: "gift-sub",
      text: "Thank you for the gift!",
    },
    host: {
      detailTemplate: "Thanks for the host!",
      headingTemplate: "{name} is now hosting!",
      message: "",
      name: "Test_User",
      template: "host",
      text: "Thanks for the host!",
    },
    kicks: {
      detailTemplate: "Thanks for the Kicks!",
      headingTemplate: "{name} sent 500 Kicks!",
      message: "This is a test message",
      name: "Test_User",
      template: "kicks",
      text: "Thanks for the Kicks!",
    },
    subscription: {
      detailTemplate: "Thanks for subscribing!",
      headingTemplate: "{name} just subscribed!",
      message: "This is a test message",
      name: "Test_User",
      template: "subscription",
      text: "Thanks for subscribing!",
    },
    "tip-donate": {
      detailTemplate: "Thank you for the tip!",
      headingTemplate: "{name} tipped $15.00!",
      message: "This is a test message",
      name: "Test_User",
      template: "tip-donate",
      text: "Thank you for the tip!",
    },
  },
  es: {
    followers: {
      detailTemplate: "¡Gracias por seguirnos!",
      headingTemplate: "¡{name} ahora te sigue!",
      message: "",
      name: "Usuario_Prueba",
      template: "followers",
      text: "¡Gracias por seguirnos!",
    },
    "gift-sub": {
      detailTemplate: "¡Gracias por el regalo!",
      headingTemplate: "¡{name} regaló una sub!",
      message: "",
      name: "Usuario_Prueba",
      template: "gift-sub",
      text: "¡Gracias por el regalo!",
    },
    host: {
      detailTemplate: "¡Gracias por el hosting!",
      headingTemplate: "¡{name} está haciendo hosting!",
      message: "",
      name: "Usuario_Prueba",
      template: "host",
      text: "¡Gracias por el hosting!",
    },
    kicks: {
      detailTemplate: "¡Gracias por los Kicks!",
      headingTemplate: "¡{name} envió 500 Kicks!",
      message: "Este es un mensaje de prueba",
      name: "Usuario_Prueba",
      template: "kicks",
      text: "¡Gracias por los Kicks!",
    },
    subscription: {
      detailTemplate: "¡Gracias por suscribirte!",
      headingTemplate: "¡{name} se acaba de suscribir!",
      message: "Este es un mensaje de prueba",
      name: "Usuario_Prueba",
      template: "subscription",
      text: "¡Gracias por suscribirte!",
    },
    "tip-donate": {
      detailTemplate: "¡Gracias por la donación!",
      headingTemplate: "¡{name} donó $15.00!",
      message: "Este es un mensaje de prueba",
      name: "Usuario_Prueba",
      template: "tip-donate",
      text: "¡Gracias por la donación!",
    },
  },
};

// oxlint-disable-next-line anti-slop/no-known-value-widening -- indexed with dynamic string keys, reworked by the console refactor
export const PRESET_LABELS: Record<string, string> = {
  followers: "Followers",
  "gift-sub": "Gift Sub",
  host: "Host",
  kicks: "KICKs",
  subscription: "Subscription",
  "tip-donate": "Tip/Donate",
};

// --- Known Default Heading Checker ---

const KNOWN_DEFAULT_HEADINGS = new Set([
  "{name} is now following!",
  "¡{name} ahora te sigue!",
  "{name} sent a gift sub!",
  "¡{name} regaló una sub!",
  "{name} is now hosting!",
  "¡{name} está haciendo hosting!",
  "{name} sent 500 Kicks!",
  "¡{name} envió 500 Kicks!",
  "{name} just subscribed!",
  "¡{name} se acaba de suscribir!",
  "{name} tipped $15.00!",
  "¡{name} donó $15.00!",
  "{messageTemplate}",
]);

const isDefaultHeading = (value: string): boolean =>
  KNOWN_DEFAULT_HEADINGS.has(value.trim());

// --- Helpers ---

const TEAM_KEYS = Object.keys(TEAM_RADIO_CONFIGS);

const determinePreviewTeam = (
  mode: RadioSkinMode,
  selectedSkins: string[],
  specificTeam: string
): string => {
  if (mode === "specific") {
    return specificTeam;
  }

  let pool: string[];

  if (mode === "random-all") {
    pool = TEAM_KEYS;
  } else if (selectedSkins.length > 0) {
    pool = selectedSkins;
  } else {
    pool = ["ferrari"];
  }

  return pool[Math.floor(Math.random() * pool.length)] || "ferrari";
};

// --- Initial State ---

export const TEST_VALUES = {
  amount: "$15.00 USD",
  message: "this is a test message",
  name: "test-user",
  text: "tipped $15.00 USD",
} as const;

const INITIAL_CONFIG: IntegrationConfig = {
  activePreset: "subscription",
  activePreviewTeam: "ferrari",
  bgColor: "grid",
  detailTemplate: LOCALIZED_PRESETS.en.subscription.detailTemplate,
  headingTemplate: LOCALIZED_PRESETS.en.subscription.headingTemplate,
  persistent: false,
  radioSkinMode: "specific",
  radioTeam: "ferrari",
  selectedRadioSkins: ["ferrari", "mercedes", "redbull"],
  selectedTemplate: "subscription",
  triggerKey: 1,
};

const INITIAL_INTEGRATIONS: Record<Integration, IntegrationConfig> = {
  botrix: { ...INITIAL_CONFIG },
  streamlabs: { ...INITIAL_CONFIG },
};

const updateIntegration = (
  integrations: Record<Integration, IntegrationConfig>,
  integration: Integration,
  patch: Partial<IntegrationConfig>
): Record<Integration, IntegrationConfig> => ({
  ...integrations,
  [integration]: { ...integrations[integration], ...patch },
});

// The v1 persisted shape: one flat, provider-scoped config. Older or
// corrupted payloads may be missing fields; every read falls back to a
// default so a bad value cannot propagate into the new slices.
interface LegacyPersistedState {
  activePreset?: string;
  activePreviewTeam?: string;
  bgColor?: string;
  detailTemplate?: string;
  headingTemplate?: string;
  locale?: string;
  persistent?: boolean;
  provider?: string;
  radioSkinMode?: string;
  radioTeam?: string;
  selectedRadioSkins?: string[];
  selectedTemplate?: string;
  showGrid?: boolean;
}

// The v2+ persisted shape: the partialized state with one flat config
// record per integration (same field shape as the v1 payload).
interface LegacyV2State {
  integrations?: Partial<Record<Integration, LegacyPersistedState>>;
  locale?: string;
  showCode?: boolean;
  showGrid?: boolean;
}

// Maps a persisted flat config record (the v1 shape, also the per-slice
// shape from v2 on) into a full IntegrationConfig, filling every missing
// or corrupted field with the integration's default.
const seedSlice = (legacy: LegacyPersistedState): IntegrationConfig => ({
  ...INITIAL_CONFIG,
  activePreset: legacy.activePreset ?? INITIAL_CONFIG.activePreset,
  activePreviewTeam:
    legacy.activePreviewTeam ?? INITIAL_CONFIG.activePreviewTeam,
  bgColor: legacy.bgColor ?? INITIAL_CONFIG.bgColor,
  detailTemplate: legacy.detailTemplate ?? "",
  headingTemplate: legacy.headingTemplate ?? "",
  persistent: legacy.persistent === true,
  radioSkinMode:
    legacy.radioSkinMode === "random-all" ||
    legacy.radioSkinMode === "random-selected"
      ? legacy.radioSkinMode
      : "specific",
  radioTeam: legacy.radioTeam ?? INITIAL_CONFIG.radioTeam,
  selectedRadioSkins: Array.isArray(legacy.selectedRadioSkins)
    ? legacy.selectedRadioSkins
    : INITIAL_CONFIG.selectedRadioSkins,
  selectedTemplate: legacy.selectedTemplate ?? INITIAL_CONFIG.selectedTemplate,
});

// Every stock heading/detail text across presets and locales, used to
// tell auto-filled template text apart from user-customized content.
const DEFAULT_TEMPLATE_TEXTS = new Set(
  Object.values(LOCALIZED_PRESETS).flatMap((presets) =>
    Object.values(presets).flatMap((preset) => [
      preset.headingTemplate,
      preset.detailTemplate,
    ])
  )
);

// A persisted slice may name a preset its integration no longer offers
// ("kicks" on Streamlabs, for example, which is not selectable in the
// alert bar). Such a slice would leave the studio stuck on an event with
// no button to leave it, so the preset resets to the default. Stock
// template texts from the stale preset reset with it; customized text is
// user content and survives.
const sanitizeSlice = (
  integration: Integration,
  config: IntegrationConfig
): IntegrationConfig => {
  const presets = presetKeysFor(integration);

  if (
    presets.includes(config.activePreset) &&
    presets.includes(config.selectedTemplate)
  ) {
    return config;
  }

  return {
    ...config,
    activePreset: INITIAL_CONFIG.activePreset,
    detailTemplate: DEFAULT_TEMPLATE_TEXTS.has(config.detailTemplate.trim())
      ? INITIAL_CONFIG.detailTemplate
      : config.detailTemplate,
    headingTemplate: DEFAULT_TEMPLATE_TEXTS.has(config.headingTemplate.trim())
      ? INITIAL_CONFIG.headingTemplate
      : config.headingTemplate,
    selectedTemplate: INITIAL_CONFIG.selectedTemplate,
  };
};

// Single source for the persist storage key, shared with resetData.
const PERSIST_KEY = "race-control-studio";

// --- Store ---

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      copied: false,
      integrations: INITIAL_INTEGRATIONS,
      locale: "en",
      showCode: false,
      showGrid: true,

      loadPreset: (integration, presetType) => {
        const state = get();

        const localePresets =
          LOCALIZED_PRESETS[state.locale] || LOCALIZED_PRESETS.en;

        const preset = localePresets[presetType];

        if (!preset) {
          return;
        }

        const config = state.integrations[integration];

        set({
          integrations: updateIntegration(state.integrations, integration, {
            activePreset: presetType,
            activePreviewTeam: determinePreviewTeam(
              config.radioSkinMode,
              config.selectedRadioSkins,
              config.radioTeam
            ),
            detailTemplate: preset.detailTemplate,
            headingTemplate: preset.headingTemplate,
            selectedTemplate: preset.template,
            triggerKey: config.triggerKey + 1,
          }),
        });
      },
      setBgColor: (integration, bgColor) => {
        const state = get();

        set({
          integrations: updateIntegration(state.integrations, integration, {
            bgColor,
          }),
        });
      },
      setCopied: (copied) => set({ copied }),
      setDetailTemplate: (integration, detailTemplate) => {
        const state = get();

        set({
          integrations: updateIntegration(state.integrations, integration, {
            detailTemplate,
          }),
        });
      },
      setHeadingTemplate: (integration, headingTemplate) => {
        const state = get();

        set({
          integrations: updateIntegration(state.integrations, integration, {
            headingTemplate,
          }),
        });
      },

      setLocale: (locale) => {
        const state = get();

        if (state.locale === locale) {
          return;
        }

        const localePresets = LOCALIZED_PRESETS[locale] || LOCALIZED_PRESETS.en;

        // Re-localize every integration's default templates that are still
        // untouched; hand-edited templates stay as the user wrote them.
        let { integrations } = state;

        // SAFETY: Object.keys of Record<Integration, IntegrationConfig> are
        // exactly the Integration ids, so the cast cannot produce a foreign id.
        for (const integration of Object.keys(integrations) as Integration[]) {
          const config = integrations[integration];

          const localePreset =
            localePresets[config.activePreset] || localePresets.subscription;

          integrations = updateIntegration(integrations, integration, {
            detailTemplate: isDefaultHeading(config.headingTemplate)
              ? config.detailTemplate
              : localePreset.detailTemplate,
            headingTemplate: isDefaultHeading(config.headingTemplate)
              ? localePreset.headingTemplate
              : config.headingTemplate,
          });
        }

        set({ integrations, locale });
      },

      setPersistent: (integration, persistent) => {
        const state = get();

        set({
          integrations: updateIntegration(state.integrations, integration, {
            persistent,
          }),
        });
      },

      setSelectedSkins: (integration, skins) => {
        const state = get();
        const config = state.integrations[integration];

        set({
          integrations: updateIntegration(state.integrations, integration, {
            activePreviewTeam: determinePreviewTeam(
              config.radioSkinMode,
              skins,
              config.radioTeam
            ),
            selectedRadioSkins: skins,
          }),
        });
      },
      setShowCode: (showCode) => set({ showCode }),
      setShowGrid: (showGrid) => set({ showGrid }),

      // Wipes every saved preference: the persisted payload is dropped from
      // localStorage and the store returns to its initial defaults.
      resetData: () => {
        localStorage.removeItem(PERSIST_KEY);

        set({
          copied: false,
          integrations: INITIAL_INTEGRATIONS,
          locale: "en",
          showCode: false,
          showGrid: true,
        });
      },

      setSkinMode: (integration, mode) => {
        const state = get();
        const config = state.integrations[integration];

        set({
          integrations: updateIntegration(state.integrations, integration, {
            activePreviewTeam: determinePreviewTeam(
              mode,
              config.selectedRadioSkins,
              config.radioTeam
            ),
            radioSkinMode: mode,
          }),
        });
      },

      setSpecificTeam: (integration, team) => {
        const state = get();
        const config = state.integrations[integration];

        set({
          integrations: updateIntegration(state.integrations, integration, {
            activePreviewTeam:
              config.radioSkinMode === "specific"
                ? team
                : config.activePreviewTeam,
            radioTeam: team,
          }),
        });
      },

      triggerReplay: (integration) => {
        const state = get();
        const config = state.integrations[integration];

        set({
          integrations: updateIntegration(state.integrations, integration, {
            activePreviewTeam: determinePreviewTeam(
              config.radioSkinMode,
              config.selectedRadioSkins,
              config.radioTeam
            ),
            triggerKey: config.triggerKey + 1,
          }),
        });
      },
    }),
    {
      migrate: (persisted, version) => {
        // An unparseable payload passes through untouched; persist re-merges
        // the rehydrate actions right after this function returns.
        if (!(persisted instanceof Object)) {
          // SAFETY: persist types migrate's return as the full store, but only the partialized slice is persisted.
          return persisted as AppState & AppActions;
        }

        const slices: Record<Integration, IntegrationConfig> = {
          botrix: { ...INITIAL_CONFIG },
          streamlabs: { ...INITIAL_CONFIG },
        };

        // SAFETY: the payload was written by this app's persist middleware (v1 flat provider-scoped config, or the v2+ partialized state); every field read falls back to a default, so a missing or corrupted value stays contained.
        const legacy = persisted as LegacyPersistedState & LegacyV2State;

        let showCode = false;

        if (version < 2) {
          // v1 stored one flat, provider-scoped config; seed it into the
          // matching integration's slice and leave the other fresh.
          slices[legacy.provider === "streamlabs" ? "streamlabs" : "botrix"] =
            seedSlice(legacy);
        } else {
          for (const integration of INTEGRATION_IDS) {
            const slice = legacy.integrations?.[integration];

            if (slice) {
              slices[integration] = seedSlice(slice);
            }
          }

          showCode = legacy.showCode === true;
        }

        // Every persisted slice is validated against its integration's
        // preset list, so a preset that a platform no longer offers cannot
        // survive a reload.
        for (const integration of INTEGRATION_IDS) {
          slices[integration] = sanitizeSlice(integration, slices[integration]);
        }

        const restored: AppState = {
          copied: false,
          integrations: slices,
          locale: legacy.locale ?? "en",
          showCode,
          showGrid: legacy.showGrid !== false,
        };

        // SAFETY: persist types migrate's return as the full store, but only
        // the partialized slice is stored; actions are re-merged by persist
        // immediately after migration, so the missing keys are never read.
        return restored as AppState & AppActions;
      },
      name: PERSIST_KEY,
      partialize: (state) => ({
        integrations: state.integrations,
        locale: state.locale,
        showCode: state.showCode,
        showGrid: state.showGrid,
      }),
      storage: createJSONStorage(() => localStorage),
      version: 3,
    }
  )
);
