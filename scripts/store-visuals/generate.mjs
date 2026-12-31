import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, realpath, rename, rm, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { languageNames } from '../../src/language.ts';
import copy from './copy.json';

const source = new URL('./', import.meta.url);
const extension = await realpath(fileURLToPath(new URL('../../dist/chrome/', source)));
const manifest = JSON.parse(await readFile(join(extension, 'manifest.json'), 'utf8'));
const output = fileURLToPath(new URL('../../artifacts/store-visuals/', source));
const scenes = [
  {
    key: 'navigation',
    file: '01-navigation',
    first: '#home-screen header',
    last: '#redirect-home',
  },
  { key: 'quiet', file: '02-quiet-watch', first: '[data-text="watching"]', last: '#quiet-watch' },
  {
    key: 'shorts',
    file: '03-shorts',
    first: '#home-screen header',
    last: '#allow-shorts-on-channels',
  },
];
const locales = Object.keys(languageNames);
assert.deepEqual(Object.keys(copy).sort(), [...locales].sort());

function escape(value) {
  assert.equal(typeof value, 'string', 'Missing localized copy');
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

async function setPopupState(page, locale) {
  await page.locator('#open-settings').click();
  await page.locator('#language').selectOption(locale);
  await page.locator('input[value="light"]').evaluate((input) => input.click());
  await page.locator('#back').click();
  for (const id of [
    'hide-shorts',
    'allow-shorts-on-channels',
    'hide-playables',
    'hide-yt-featured',
    'redirect-home',
    'quiet-watch',
  ]) {
    const input = page.locator('#' + id);
    if (!(await input.isChecked())) await input.locator('..').click();
    assert.ok(await input.isChecked(), id);
  }
  assert.equal(await page.locator('html').getAttribute('lang'), locale);
  assert.equal(await page.locator('html').getAttribute('dir'), locale === 'ar' ? 'rtl' : 'ltr');
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
  await page.mouse.move(0, 0);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(document.getAnimations().map((animation) => animation.finished));
  });
}

async function capturePopup(page, scene) {
  const first = await page.locator(scene.first).boundingBox();
  const last = await page.locator(scene.last).locator('xpath=ancestor::label[1]').boundingBox();
  const y = Math.max(0, Math.floor(first.y) - 10);
  const width = await page.locator('body').evaluate((body) => body.clientWidth);
  return page.screenshot({
    clip: { x: 0, y, width, height: Math.ceil(last.y + last.height) + 9 - y },
  });
}

async function render(board, scene, locale, png, directory, common) {
  const words = copy[locale];
  const body = scene.template.replace(/\{\{(\w+)\}\}/g, (_, key) => escape(words[key]));
  const { title, caption } = words[scene.key];
  const heading = common
    ? ''
    : `<h1>${escape(title)}<span>${locale === 'ja' ? '。' : '.'}</span></h1><p class="intro">${escape(caption)}</p>`;
  const html = `<!doctype html><html lang="${locale}" dir="${locale === 'ar' ? 'rtl' : 'ltr'}"><head>
    <meta charset="utf-8"><base href="${escape(source.href)}"><link rel="stylesheet" href="gallery.css"></head>
    <body><main class="scene-${scene.key} ${common ? 'firefox' : ''}"><header><img src="../../src/assets/icons/icon-128.png" alt="">YouTube Essentials</header>
    ${heading}${body}</main></body></html>`;
  await board.setContent(html);
  await board.locator('[data-popup]').evaluate(
    (img, src) => {
      img.src = src;
    },
    'data:image/png;base64,' + png.toString('base64'),
  );
  await board.evaluate(async () => {
    await Promise.all(Array.from(document.images, (image) => image.decode()));
    await document.fonts.ready;
    // Keep long translated headlines on one line within the approved margins.
    const heading = document.querySelector('h1');
    if (heading) {
      heading.style.whiteSpace = 'nowrap';
      const range = document.createRange();
      range.selectNodeContents(heading);
      const size = parseFloat(getComputedStyle(heading).fontSize);
      const width = range.getBoundingClientRect().width;
      if (width > 1216) heading.style.fontSize = (size * 1216) / width + 'px';
    }
    const rect = document.querySelector('.ui').getBoundingClientRect();
    if (rect.bottom > 788)
      document.querySelector('.ui').style.top =
        parseFloat(getComputedStyle(document.querySelector('.ui')).top) -
        (rect.bottom - 788) +
        'px';
    const intro = document.querySelector('.intro');
    if (
      intro &&
      intro.getBoundingClientRect().bottom + 8 >
        Math.min(rect.top, document.querySelector('.panel').getBoundingClientRect().top)
    ) {
      throw new Error('Translated introduction overlaps the scene');
    }
  });
  await mkdir(directory, { recursive: true });
  await board.screenshot({ path: join(directory, scene.file + '.png') });
}

async function generate(stage, profile) {
  const context = await chromium.launchPersistentContext(profile, {
    channel: 'chromium',
    headless: true,
    viewport: { width: 352, height: 800 },
    deviceScaleFactor: 3,
    ignoreDefaultArgs: ['--disable-extensions'],
    args: ['--disable-extensions-except=' + extension, '--load-extension=' + extension],
  });
  try {
    const popup = await context.newPage();
    // Chromium derives an unpacked extension ID from the canonical directory path.
    const digest = createHash('sha256')
      .update(extension, process.platform === 'win32' ? 'utf16le' : 'utf8')
      .digest('hex');
    const id = digest
      .slice(0, 32)
      .replace(/[0-9a-f]/g, (digit) => String.fromCharCode(97 + parseInt(digit, 16)));
    await popup.goto(`chrome-extension://${id}/${manifest.action.default_popup}`);
    const browser = await chromium.launch({
      channel: 'chromium',
      args: ['--allow-file-access-from-files'],
    });
    try {
      const board = await browser.newPage({
        viewport: { width: 1280, height: 800 },
        deviceScaleFactor: 1,
      });
      // Establish a local file origin for the fonts and bundled photography.
      await board.goto(new URL('01-navigation.html', source).href);
      const captions = {};
      for (const scene of scenes)
        scene.template = await readFile(new URL(scene.file + '.html', source), 'utf8');
      for (const locale of locales) {
        const chromeLocale = locale.replace('-', '_');
        await readFile(join(extension, '_locales', chromeLocale, 'messages.json'));
        await setPopupState(popup, locale);
        const amoLocale = locale === 'en' ? 'en-US' : locale;
        captions[amoLocale] = {};
        for (const scene of scenes) {
          const image = await capturePopup(popup, scene);
          await render(board, scene, locale, image, join(stage, 'chrome', chromeLocale), false);
          if (locale === 'en')
            await render(board, scene, locale, image, join(stage, 'firefox'), true);
          const { title, caption } = copy[locale][scene.key];
          captions[amoLocale][scene.file + '.png'] =
            title + (locale === 'ja' ? '。' : '. ') + caption;
        }
      }
      await writeFile(
        join(stage, 'firefox', 'captions.json'),
        JSON.stringify(captions, null, 2) + '\n',
      );
    } finally {
      await browser.close();
    }
  } finally {
    await context.close();
  }
}

await mkdir(output, { recursive: true });
const stage = await mkdtemp(join(output, '.pending-'));
const profile = await mkdtemp(join(tmpdir(), 'youtube-essentials-store-'));
try {
  await generate(stage, profile);
  const complete = join(output, 'gallery-' + basename(stage).slice('.pending-'.length));
  await rename(stage, complete);
  console.log(`30 localized Chrome images, 3 shared Firefox images and 30 captions: ${complete}`);
} finally {
  await rm(stage, { recursive: true, force: true });
  await rm(profile, { recursive: true, force: true });
}
