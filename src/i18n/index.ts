import enUS from "./locales/en-US.json";
import zhCN from "./locales/zh-CN.json";

export const DEFAULT_LANGUAGE = "en-US" as const;
export const SUPPORTED_LANGUAGES = ["en-US", "zh-CN"] as const;
export type AppLanguage = (typeof SUPPORTED_LANGUAGES)[number];

type Dictionary = Record<string, string>;
type TranslationValues = Record<string, string | number | boolean | null | undefined>;

const dictionaries: Record<AppLanguage, Dictionary> = {
  "en-US": enUS,
  "zh-CN": zhCN,
};

function interpolate(template: string, values?: TranslationValues) {
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = values[name];
    return value === undefined || value === null ? match : String(value);
  });
}

export function translate(key: string, values?: TranslationValues, language: AppLanguage = DEFAULT_LANGUAGE) {
  const translated = dictionaries[language]?.[key] ?? dictionaries[DEFAULT_LANGUAGE][key] ?? key;
  return interpolate(translated, values);
}

