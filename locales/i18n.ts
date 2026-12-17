export const Locales: Record<string, string> = {
    en: 'English',
    zh: '简体中文',
    ja: '日本語',
    ko: '한국인',
    ru: 'Русский',
    fr: 'Français'
}

export type Locale = keyof typeof Locales;

export const LocaleData: { defaultLocale: Locale, locales: Locale[] } = {
    defaultLocale: 'en',
    locales: Object.keys(Locales),
} as const;
