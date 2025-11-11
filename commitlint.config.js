// commitlint.config.js
module.exports = {
  extends: ["@commitlint/config-conventional"],
  parserPreset: {
    parserOpts: {
      headerPattern:
        /^\[#\d+\] (feat|fix|docs|style|refactor|test|chore): (.+)$/,
      headerCorrespondence: ["type", "subject"],
    },
  },
  rules: {
    "type-enum": [
      2,
      "always",
      ["feat", "fix", "docs", "style", "refactor", "test", "chore"],
    ],
    "subject-empty": [2, "never"],
    "scope-empty": [2, "always"],
    "header-max-length": [2, "always", 100],
  },
};
