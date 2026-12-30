import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { languageNames, resolveLanguage } from '../src/language';
import { messages } from '../src/popup/messages';

test('system language follows the first supported preference, then falls back to English', () => {
  expect(resolveLanguage('system', ['de', 'fr-CA', 'ar'])).toBe('fr');
  expect(resolveLanguage('system', ['pt-BR'])).toBe('pt-PT');
  expect(resolveLanguage('system', ['de'])).toBe('en');
  expect(resolveLanguage('ja', ['fr'])).toBe('ja');
});

test('each language covers the visible and accessible popup strings', () => {
  const html = readFileSync(new URL('../src/popup/popup.html', import.meta.url), 'utf8');
  const keys = [...html.matchAll(/data-(?:text|label)="([^"]+)"/g)].map((match) => match[1]);
  for (const locale of Object.keys(languageNames) as (keyof typeof messages)[]) {
    for (const key of keys) {
      expect(messages[locale]).toHaveProperty(key!);
    }
  }
});
