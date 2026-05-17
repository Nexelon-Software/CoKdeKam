# Android signing in this project

## How it works

1. **Config plugin**  
   `plugins/withAndroidSigning.js` runs at **prebuild** time. It edits the generated `android/app/build.gradle` so that:
   - Gradle looks for `keystore.properties` in the **Android project root** (`android/`, i.e. `apps/expo/android/`).
   - If that file exists, it loads `storeFile`, `storePassword`, `keyAlias`, `keyPassword` and uses them for the **release** signing config.
   - If it does not exist, release builds fall back to **debug** signing (so you can still build without a keystore).

2. **Where files live**
   - **`keystore.properties`**  
     You can keep it in the Expo app root (`apps/expo/keystore.properties`). The plugin copies it into `android/keystore.properties` during prebuild so Gradle can find it.  
     If you run prebuild yourself and don’t use that copy step, you must put `keystore.properties` under `android/` yourself (e.g. copy it after each prebuild).

   - **Keystore file (`.jks`)**  
     Gradle resolves `storeFile` relative to **`android/app/`**. So:
     - Put your `.jks` file under `android/app/`, e.g.  
       `android/app/nexelon__story-reader-keystore.bak.jks`
     - In `keystore.properties`, set `storeFile` to **only the filename** (no path, no `@`), e.g.  
        `storeFile=nexelon__story-reader-keystore.bak.jks`  
       The `@` prefix is not special to Gradle; it would make it look for a file whose name literally starts with `@`, which usually fails.

3. **Build flow (local)**

   ```text
   npx expo prebuild
   → android/ is (re)generated
   → Plugin copies apps/expo/keystore.properties → android/keystore.properties
   → You must place your .jks in android/app/<storeFile value>
   cd android && ./gradlew bundleRelease
   → Gradle reads android/keystore.properties and signs with that keystore
   ```

4. **EAS Build (cloud)**

   EAS does **not** use `android/` from your repo. It runs `expo prebuild` in the cloud, so the copied `keystore.properties` would only be there if it’s in the repo and the plugin copies it. The **keystore file** is sensitive and should not be committed. So for EAS you normally use **EAS credentials**: upload your keystore once with `eas credentials`, and EAS will use it for every Android build. The “wrong signing” error on Play usually means the key used for the upload (e.g. by EAS) is not the same as the key Play has registered; stick to one key for uploads (either always EAS with your uploaded keystore, or always local with the same `.jks` and same `keystore.properties`).

## Summary

| What                     | Location / value                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------- |
| `keystore.properties`    | `apps/expo/keystore.properties` (plugin copies to `android/` at prebuild)                         |
| `storeFile` in that file | Filename only, relative to `android/app/`, e.g. `nexelon__story-reader-keystore.bak.jks` (no `@`) |
| `.jks` file              | Put in `android/app/` (e.g. `android/app/nexelon__story-reader-keystore.bak.jks`)                 |
| EAS builds               | Use `eas credentials`; do not commit the `.jks` file                                              |
