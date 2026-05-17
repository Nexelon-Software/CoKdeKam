export interface I18nConfig {
  locales: readonly string[];
  defaultLocale: string;
}

export const i18n: I18nConfig = {
  locales: ["sk", "en"],
  defaultLocale: "sk",
};
