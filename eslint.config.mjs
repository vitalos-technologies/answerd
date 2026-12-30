import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // The marketing site is a separate Next.js project with its own lint config
    "marketing-site/**",
    ".claude/**",
    // The care kit's script, the same file in every project: CommonJS, so it runs without a build
    "scripts/page_speed.cjs",
    // Cloudflare build output
    ".open-next/**",
    ".wrangler/**",
  ]),
]);

export default eslintConfig;
