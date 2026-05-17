const fs = require("fs");
const path = require("path");
const { withAppBuildGradle, withDangerousMod } = require("expo/config-plugins");

/**
 * Copies keystore.properties from the Expo app root (e.g. apps/expo/) into
 * android/ so Gradle can find it. Run at prebuild so one file location works.
 */
function withCopyKeystoreProperties(config) {
  return withDangerousMod(config, [
    "android",
    async (config) => {
      const projectRoot = config.modRequest.projectRoot;
      const androidRoot = config.modRequest.platformProjectRoot;
      const src = path.join(projectRoot, "keystore.properties");
      const dest = path.join(androidRoot, "keystore.properties");
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest);
      }
      return config;
    },
  ]);
}

/**
 * Config plugin that adds release signing configuration to the generated
 * android/app/build.gradle. When keystore.properties exists in the android/
 * folder, release builds will be signed with the configured keystore.
 * Otherwise, release falls back to debug signing (for CI or first-time setup).
 */
function withAndroidSigning(config) {
  return withCopyKeystoreProperties(
    withAppBuildGradle(config, (config) => {
      if (config.modResults.language !== "groovy") {
        return config;
      }

      let contents = config.modResults.contents;

      // Add keystore loading and release signingConfig after the debug block
      // Insert before "buildTypes {" - we add our release config and conditional logic
      const signingConfigsEnd = /(\s+}\s+}\s+)(buildTypes\s+{)/;
      if (!signingConfigsEnd.test(contents)) {
        return config;
      }

      const keystoreBlock = `
    def keystorePropertiesFile = rootProject.file("keystore.properties")
    if (keystorePropertiesFile.exists()) {
        def keystoreProperties = new Properties()
        keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
        signingConfigs {
            release {
                storeFile file(keystoreProperties['storeFile'])
                storePassword keystoreProperties['storePassword']
                keyAlias keystoreProperties['keyAlias']
                keyPassword keystoreProperties['keyPassword']
            }
        }
    }
`;

      contents = contents.replace(
        signingConfigsEnd,
        `$1${keystoreBlock}
    $2`,
      );

      // Replace release signingConfig from debug to conditional (release if keystore exists, else debug)
      // Replace the LAST occurrence (release block); the first is in the debug buildType
      const lastIndex = contents.lastIndexOf(
        "signingConfig signingConfigs.debug",
      );
      if (lastIndex !== -1) {
        contents =
          contents.slice(0, lastIndex) +
          "signingConfig keystorePropertiesFile.exists() ? signingConfigs.release : signingConfigs.debug" +
          contents.slice(
            lastIndex + "signingConfig signingConfigs.debug".length,
          );
      }

      config.modResults.contents = contents;
      return config;
    }),
  );
}

module.exports = withAndroidSigning;
