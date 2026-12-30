export const languageNames = {
  en: 'English',
  fr: 'Français',
  ar: 'العربية',
  ja: '日本語',
  nl: 'Nederlands',
  ro: 'Română',
  'pt-PT': 'Português (Portugal)',
  fi: 'Suomi',
  pl: 'Polski',
  ru: 'Русский',
} as const;

export type Locale = keyof typeof languageNames;
export type Language = 'system' | Locale;

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && Object.hasOwn(languageNames, value);
}

export function resolveLanguage(language: Language, preferred: readonly string[]): Locale {
  if (language !== 'system') return language;
  for (const tag of preferred) {
    const base = tag.toLowerCase().split('-')[0];
    if (base === 'pt') return 'pt-PT';
    if (isLocale(base)) return base;
  }
  return 'en';
}
