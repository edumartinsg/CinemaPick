import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

/**
 * Keeps this package portable. Restricting UI frameworks and browser globals here means a
 * future React Native app can import it without a rewrite, and the mistake fails in CI
 * instead of surfacing months later when the mobile app starts.
 */
const FORBIDDEN_IMPORTS = ["react", "react-dom", "next", "next/*", "react-native", "expo", "expo/*"];
const FORBIDDEN_GLOBALS = ["window", "document", "navigator", "localStorage", "sessionStorage", "location"];

export default defineConfig([
  ...tseslint.configs.recommended,
  {
    rules: {
      "no-restricted-imports": ["error", { patterns: FORBIDDEN_IMPORTS }],
      "no-restricted-globals": ["error", ...FORBIDDEN_GLOBALS],
    },
  },
]);
