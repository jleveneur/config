/**
 * Oxfmt's rules, shared by jleveneur's repositories. `.oxfmtrc.json` cannot
 * extend a file, so each one has an `oxfmt.config.ts` at its root instead:
 *
 *   export { default } from "@jleveneur/config/oxfmt.js"
 *
 * Patterns are relative to that file, not to this one.
 */
export default {
  printWidth: 100,
  semi: false,
  singleQuote: false,
  trailingComma: "none",
  arrowParens: "always",
  bracketSpacing: true,
  endOfLine: "lf",
  tabWidth: 2,
  useTabs: false,
  sortImports: {
    internalPattern: ["@/"],
    newlinesBetween: true,
    customGroups: [{ groupName: "repo", elementNamePattern: ["@repo", "@repo/**"] }],
    groups: [
      "side_effect",
      "builtin",
      "external",
      "repo",
      "internal",
      ["parent", "sibling", "index"],
      "side_effect_style",
      "style",
      "unknown"
    ]
  },
  ignorePatterns: [
    "**/dist/**",
    "**/.next/**",
    "**/coverage/**",
    "**/node_modules/**",
    "bun.lock",
    "/CHANGELOG.md",
    "**/*.generated.*",
    "**/openapi.json"
  ]
}
