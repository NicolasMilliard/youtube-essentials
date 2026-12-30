# YouTube Essentials

[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-Install-4285F4?logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/youtube-essentials/ehifhlciopjmjlfgdgkkamfhkjgjamig)
[![Firefox Add-ons](https://img.shields.io/badge/Firefox_Add--ons-Install-FF7139?logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/en-US/firefox/addon/youtube-essentials/)

Choose what you see on YouTube. This extension for Chrome and Firefox lets you hide distractions while you browse and watch. Your preferences stay in your browser.

[Visit the website](https://youtube-essentials.milliard.dev/) · [Release notes](CHANGELOG.md)

## Development

Clone this repository and install dependencies with Bun 1.3.13. Node.js 22 or later is required for the Firefox tooling.

```sh
bun install --frozen-lockfile
```

- **Chrome 120+** — Run `bun run dev:chrome`. Open `chrome://extensions`, enable **Developer mode**, choose **Load unpacked**, and select `dist/chrome/`.
- **Firefox 140+ (desktop)** — Run `bun run dev:firefox`. Open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on**, and select `dist/firefox/manifest.json`.

Both commands rebuild as you edit. Reload the extension and refresh YouTube to try your changes.

See [Contributing](CONTRIBUTING.md) for testing and pull request guidelines.

## Store artwork

Run `bun run store:visuals` to build the Chrome extension and generate the localized store
galleries. See [Store visuals](scripts/store-visuals/README.md) for browser setup, output
locations and Firefox captions.
