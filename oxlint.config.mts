import { defineConfig } from "oxlint";
import antiSlop from "ultracite/oxlint/anti-slop";
import core from "ultracite/oxlint/core";
import { jsPluginSettings, selectJsPlugins } from "ultracite/oxlint/js-plugins";
import next from "ultracite/oxlint/next";
import nextJsPlugins from "ultracite/oxlint/next/js-plugins";
import react from "ultracite/oxlint/react";
import shadcn from "ultracite/oxlint/shadcn";

const jsPlugins = selectJsPlugins(["react-doctor"]);

export default defineConfig({
  env: core.env,
  extends: [core, react, next, antiSlop, shadcn, jsPlugins, nextJsPlugins],
  // Vendored shadcn primitives and the agent skill bundle are not ours to restyle.
  ignorePatterns: [
    ...core.ignorePatterns,
    "components/ui/**",
    ".agents/**",
    ".next/**",
    "out/**",
  ],
  // oxlint only reads jsPlugins/settings from the root config, never from extends.
  jsPlugins: [...jsPlugins.jsPlugins, ...shadcn.jsPlugins],
  settings: jsPluginSettings,
});
