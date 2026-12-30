import { extensionStorage } from './extension';
import { isLocale, type Language } from './language';

export type Theme = 'system' | 'light' | 'dark';

export type Settings = {
  hideShorts: boolean;
  allowShortsOnChannels: boolean;
  hidePlayables: boolean;
  hideYtFeatured: boolean;
  hideShoppingCards: boolean;
  quietWatch: boolean;
  redirectHome: boolean;
  theme: Theme;
  language: Language;
};

export const DEFAULT_SETTINGS: Settings = {
  hideShorts: true,
  allowShortsOnChannels: true,
  hidePlayables: true,
  hideYtFeatured: true,
  hideShoppingCards: false,
  quietWatch: false,
  redirectHome: false,
  theme: 'system',
  language: 'system',
};

export async function getSettings(): Promise<Settings> {
  const stored = await extensionStorage.local.get([
    'hideShorts',
    'allowShortsOnChannels',
    'hidePlayables',
    'hideYtFeatured',
    'hideShoppingCards',
    'quietWatch',
    'redirectHome',
    'theme',
    'language',
  ]);

  const theme =
    stored.theme === 'light' || stored.theme === 'dark' || stored.theme === 'system'
      ? stored.theme
      : DEFAULT_SETTINGS.theme;

  return {
    hideShorts:
      typeof stored.hideShorts === 'boolean' ? stored.hideShorts : DEFAULT_SETTINGS.hideShorts,
    allowShortsOnChannels:
      typeof stored.allowShortsOnChannels === 'boolean'
        ? stored.allowShortsOnChannels
        : DEFAULT_SETTINGS.allowShortsOnChannels,
    hidePlayables:
      typeof stored.hidePlayables === 'boolean'
        ? stored.hidePlayables
        : DEFAULT_SETTINGS.hidePlayables,
    hideYtFeatured:
      typeof stored.hideYtFeatured === 'boolean'
        ? stored.hideYtFeatured
        : DEFAULT_SETTINGS.hideYtFeatured,
    hideShoppingCards:
      typeof stored.hideShoppingCards === 'boolean'
        ? stored.hideShoppingCards
        : DEFAULT_SETTINGS.hideShoppingCards,
    quietWatch:
      typeof stored.quietWatch === 'boolean' ? stored.quietWatch : DEFAULT_SETTINGS.quietWatch,
    redirectHome:
      typeof stored.redirectHome === 'boolean'
        ? stored.redirectHome
        : DEFAULT_SETTINGS.redirectHome,
    theme,
    language: isLocale(stored.language) ? stored.language : DEFAULT_SETTINGS.language,
  };
}

export async function setSetting<K extends keyof Settings>(
  key: K,
  value: Settings[K],
): Promise<void> {
  await extensionStorage.local.set({
    [key]: value,
  });
}
