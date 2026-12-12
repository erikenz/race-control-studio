import { defineConfig } from "oxfmt";
import ultracite from "ultracite/oxfmt";

export default defineConfig({
  ...ultracite,
  // Vendored agent skills and generated output are not ours to reformat.
  ignorePatterns: [".agents/**", ".next/**", "out/**", "node_modules/**"],
});
