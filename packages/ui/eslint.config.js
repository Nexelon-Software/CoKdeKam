import baseConfig from "@cokdekam/eslint-config/base";
import reactConfig from "@cokdekam/eslint-config/react";

/** @type {import('typescript-eslint').Config} */
export default [
  {
    ignores: ["dist/**"],
  },
  ...baseConfig,
  ...reactConfig,
];
