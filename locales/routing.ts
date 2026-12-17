import { defineRouting } from "next-intl/routing";
import { Locales } from "./i18n";

export const routing = defineRouting({
    locales: Object.keys(Locales),
    defaultLocale: 'en',
    localePrefix: 'as-needed',
    localeCookie: {
        name: '__locale',
        maxAge: 60 * 60 * 24 * 365
    }
});