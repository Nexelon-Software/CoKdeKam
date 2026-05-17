import baseConfig, { restrictEnvAccess } from "@cokdekam/eslint-config/base";
import nextjsConfig from "@cokdekam/eslint-config/nextjs";
import reactConfig from "@cokdekam/eslint-config/react";

/** @type {import('typescript-eslint').Config} */
export default [
  {
    ignores: [".next/**"],
  },
  ...baseConfig,
  ...reactConfig,
  ...nextjsConfig,
  ...restrictEnvAccess,
];
