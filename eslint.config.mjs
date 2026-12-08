import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // The ported design (spay-website/source) sizes every image with inline
    // `calc(Npx * var(--s, 1))` styles and the site serves images unoptimised
    // (next.config `images.unoptimized`), so next/image would add a wrapper
    // and change layout without optimising anything.
    files: ["src/components/web/**"],
    rules: { "@next/next/no-img-element": "off" },
  },
  {
    // Dev-only i18n tools run with tsx, never bundled into the site. Their
    // `as any` casts poke at arbitrary JSON in test assertions.
    files: ["src/scripts/**"],
    rules: { "@typescript-eslint/no-explicit-any": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
