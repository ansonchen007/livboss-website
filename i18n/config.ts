export const locales = ['en', 'zh', 'zh-hk', 'ja'] as const;
export const defaultLocale = 'en' as const;

export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: 'English',
  zh: '简体中文',
  'zh-hk': '繁體中文',
  ja: '日本語',
};

export const localeMapping: Record<string, Locale> = {
  'en': 'en',
  'zh': 'zh',
  'zh-CN': 'zh',
  'zh-Hans': 'zh',
  'zh-hk': 'zh-hk',
  'zh-HK': 'zh-hk',
  'zh-Hant': 'zh-hk',
  'zh-Hant-HK': 'zh-hk',
  'ja': 'ja',
};

/**
 * Per-locale metadata. Single source of truth so adding a locale only requires
 * one entry here (plus its message folder and any article content files).
 */
export interface LocaleMeta {
  /** Compact label shown next to the globe icon in the language switcher. */
  shortLabel: string;
  /** Folder under `locales/` holding this locale's `common.json`. */
  messageFolder: string;
  /** Value for `<html lang>`. */
  htmlLang: string;
  /** Value for Open Graph `og:locale`. */
  ogLocale: string;
  /** hreflang key used in metadata alternates and the sitemap. */
  hreflang: string;
  /** BCP-47 tag used for `Date#toLocaleDateString`. */
  dateLocale: string;
}

export const localeConfig: Record<Locale, LocaleMeta> = {
  'en': {
    shortLabel: 'EN',
    messageFolder: 'en',
    htmlLang: 'en',
    ogLocale: 'en_US',
    hreflang: 'en',
    dateLocale: 'en-US',
  },
  'zh': {
    shortLabel: '简',
    messageFolder: 'zh-CN',
    htmlLang: 'zh-CN',
    ogLocale: 'zh_CN',
    hreflang: 'zh-CN',
    dateLocale: 'zh-CN',
  },
  'zh-hk': {
    shortLabel: '繁',
    messageFolder: 'zh-HK',
    htmlLang: 'zh-HK',
    ogLocale: 'zh_HK',
    hreflang: 'zh-HK',
    dateLocale: 'zh-HK',
  },
  'ja': {
    shortLabel: '日',
    messageFolder: 'ja',
    htmlLang: 'ja',
    ogLocale: 'ja_JP',
    hreflang: 'ja',
    dateLocale: 'ja-JP',
  },
};

function metaFor(locale: string): LocaleMeta {
  return localeConfig[locale as Locale] ?? localeConfig[defaultLocale];
}

/** Open Graph `og:locale` for a (possibly unknown) locale string. */
export function ogLocaleFor(locale: string): string {
  return metaFor(locale).ogLocale;
}

/** hreflang key for a (possibly unknown) locale string. */
export function hreflangFor(locale: string): string {
  return metaFor(locale).hreflang;
}

/** `<html lang>` value for a (possibly unknown) locale string. */
export function htmlLangFor(locale: string): string {
  return metaFor(locale).htmlLang;
}

/** `toLocaleDateString` locale tag for a (possibly unknown) locale string. */
export function dateLocaleFor(locale: string): string {
  return metaFor(locale).dateLocale;
}

/** Folder under `locales/` for a (possibly unknown) locale string. */
export function messageFolderFor(locale: string): string {
  return metaFor(locale).messageFolder;
}
