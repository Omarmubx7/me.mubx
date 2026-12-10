import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Static export: images are already sized and compressed, so next/image adds nothing.
      "@next/next/no-img-element": "off",
      // Full page loads on purpose, so every page boots its own scroll story cleanly.
      "@next/next/no-html-link-for-pages": "off",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", ".kilo/**", "videos/**", "mubx media/**"]),
]);

export default eslintConfig;
