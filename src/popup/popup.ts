import { getVersion } from '../extension';
import { isLocale, languageNames, resolveLanguage, type Language } from '../language';
import { getSettings, setSetting, type Settings, type Theme } from '../storage';
import { messages } from './messages';

function element<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing popup element: ${id}`);
  return node as T;
}

const home = element('home-screen');
const settingsScreen = element('settings-screen');
const openButton = element('open-settings');
const back = element('back');
const languageSelect = element<HTMLSelectElement>('language');

function showSettings(open: boolean) {
  home.inert = open;
  settingsScreen.inert = !open;
  document.documentElement.classList.toggle('show-settings', open);
  (open ? back : openButton).focus({ preventScroll: true });
}

function applyLanguage(language: Language) {
  const locale = resolveLanguage(language, navigator.languages);
  const strings = messages[locale];
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  for (const node of document.querySelectorAll<HTMLElement>('[data-text], [data-label]')) {
    const key = (node.dataset.text ?? node.dataset.label) as keyof typeof strings;
    if (node.dataset.label) node.setAttribute('aria-label', strings[key]);
    else node.textContent = strings[key];
  }
  const path = locale === 'en' ? '/' : `/${locale.toLowerCase()}/`;
  element<HTMLAnchorElement>('website').pathname = path;
  element<HTMLAnchorElement>('privacy').pathname = path + 'privacy/';
}

async function init() {
  const settings = await getSettings();
  const toggles = {
    hideShorts: 'hide-shorts',
    allowShortsOnChannels: 'allow-shorts-on-channels',
    hidePlayables: 'hide-playables',
    hideYtFeatured: 'hide-yt-featured',
    redirectHome: 'redirect-home',
    quietWatch: 'quiet-watch',
    hideShoppingCards: 'hide-shopping-cards',
  } satisfies Record<Exclude<keyof Settings, 'theme' | 'language'>, string>;
  const channelToggle = element<HTMLInputElement>(toggles.allowShortsOnChannels);
  const channelOption = element('channel-option');
  function showChannelOption(show: boolean) {
    channelOption.inert = !show;
    channelToggle.disabled = !show;
  }
  showChannelOption(settings.hideShorts);
  for (const key of Object.keys(toggles) as (keyof typeof toggles)[]) {
    const input = element<HTMLInputElement>(toggles[key]);
    input.checked = settings[key];
    input.addEventListener('change', async () => {
      if (key === 'hideShorts') showChannelOption(input.checked);
      await setSetting(key, input.checked);
    });
  }

  document.documentElement.dataset.theme = settings.theme;
  for (const input of document.querySelectorAll<HTMLInputElement>('input[name="theme"]')) {
    input.checked = input.value === settings.theme;
    input.addEventListener('change', async () => {
      document.documentElement.dataset.theme = input.value;
      await setSetting('theme', input.value as Theme);
    });
  }
  for (const [code, name] of Object.entries(languageNames)) {
    const option = new Option(name, code);
    option.lang = code;
    languageSelect.add(option);
  }
  languageSelect.value = settings.language;
  applyLanguage(settings.language);
  languageSelect.addEventListener('change', async () => {
    const value = languageSelect.value;
    if (value !== 'system' && !isLocale(value)) return;
    applyLanguage(value);
    await setSetting('language', value);
  });
  window.addEventListener('languagechange', () => {
    if (languageSelect.value === 'system') applyLanguage('system');
  });

  element('version').textContent = getVersion();
  openButton.addEventListener('click', () => showSettings(true));
  back.addEventListener('click', () => showSettings(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !settingsScreen.inert && !event.defaultPrevented) {
      event.preventDefault();
      showSettings(false);
    }
  });
  document.querySelector('main')!.inert = false;
}

void init();
