export const locales = ['fr', 'en', 'de'] as const;
export const defaultLocale = 'fr' as const;

export type Locale = (typeof locales)[number];
