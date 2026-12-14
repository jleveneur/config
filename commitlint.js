/**
 * Conventional Commits, shared by jleveneur's repositories:
 *
 *   export default { extends: ["@jleveneur/config/commitlint.js"] }
 *
 * Because pull requests are squash-merged, the PR title becomes the commit
 * message, so this is what keeps `main`'s history readable, makes `git bisect`
 * meaningful, and lets release-please work out the next version.
 *
 * @type {import("@commitlint/types").UserConfig}
 */
export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "feat", // A new capability
        "fix", // A bug fix
        "perf", // A performance improvement
        "refactor", // No behaviour change
        "docs", // Documentation only
        "test", // Tests only
        "build", // Build system, dependencies, tooling config
        "ci", // Pipelines
        "chore", // Maintenance with no src or test change
        "revert"
      ]
    ],
    // Scopes are package or app names without the @repo/ prefix. Left open
    // rather than enumerated, so adding a package does not require editing a
    // list that would go stale and start blocking valid commits.
    "scope-case": [2, "always", "kebab-case"],
    // French and English subjects stay in sentence case, including proper nouns.
    "subject-case": [0],
    "subject-empty": [2, "never"],
    "subject-full-stop": [2, "never", "."],
    "header-max-length": [2, "always", 100],
    // A body is one paragraph. Wrapping it at 100 characters only rejects
    // ordinary sentences; the header limit above still keeps the subject short.
    "body-max-line-length": [0],
    "footer-leading-blank": [2, "always"]
  }
}
