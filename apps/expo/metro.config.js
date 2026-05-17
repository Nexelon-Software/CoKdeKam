// Learn more: https://docs.expo.dev/guides/monorepos/
const path = require("node:path");
const { getDefaultConfig } = require("expo/metro-config");
const { FileStore } = require("metro-cache");
const { withNativeWind } = require("nativewind/metro");

let config = getDefaultConfig(__dirname);

config = withNativeWind(config, {
  input: "./src/styles.css",
  configPath: "./tailwind.config.ts",
});

// In a pnpm monorepo, workspace packages in `apps/expo/node_modules` are often
// symlinks to `../../packages/*`. Ensure Metro watches the workspace so those
// symlink targets are indexed and resolvable in release bundling.
const workspaceRoot = path.resolve(__dirname, "../..");
config.watchFolders = Array.from(
  new Set([...(config.watchFolders ?? []), workspaceRoot]),
);

// Enable Node-style package.json "exports" resolution so workspace package subpath
// imports like "@cokdekam/auth/client" resolve in Metro (including release bundling).
config.resolver = config.resolver ?? {};
config.resolver.unstable_enablePackageExports = true;
config.resolver.nodeModulesPaths = [
  path.join(__dirname, "node_modules"),
  path.join(workspaceRoot, "node_modules"),
];

module.exports = withTurborepoManagedCache(config);

/**
 * Move the Metro cache to the `.cache/metro` folder.
 * If you have any environment variables, you can configure Turborepo to invalidate it when needed.
 *
 * @see https://turborepo.com/docs/reference/configuration#env
 * @param {import('expo/metro-config').MetroConfig} config
 * @returns {import('expo/metro-config').MetroConfig}
 */
function withTurborepoManagedCache(config) {
  config.cacheStores = [
    new FileStore({ root: path.join(__dirname, ".cache/metro") }),
  ];
  return config;
}
