# Store visuals

From the repository root, install the locked dependencies and the matching Playwright browser once:

```sh
bun install --frozen-lockfile
bunx playwright-core install chromium
```

Generate the galleries:

```sh
bun run store:visuals
```

The command compiles the extension, loads it unpacked into a temporary Chrome for Testing
profile and opens the popup document declared by its manifest. It selects the language and light
theme in Preferences and turns on the actual navigation and Quiet watch switches. It captures
the rendered controls at 3× resolution, then composites them with the local YouTube demonstration
scenes. No YouTube account or external image service is needed. Use the same OS, system fonts
(including Arabic and Japanese) and locked browser version for matching typography across runs.

A completed run prints its own directory under `artifacts/store-visuals/`. Earlier runs are
preserved. The artwork is separate from the extension packages.

| Output                  | Contents                                                                                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `chrome/<locale>/`      | Three 1280 × 800 PNGs in display order for each of the ten locales. The Chrome package includes the corresponding native message catalogs, including `pt_PT`. |
| `firefox/`              | Three common 1280 × 800 PNGs showing the shared popup in English, with the editorial headings omitted.                                                        |
| `firefox/captions.json` | Captions for each image, grouped by AMO locale and keyed by filename. Upload each image once and enter its translated caption for each listing language.      |

The three numbered HTML fragments and `gallery.css` define the approved compositions.
Edit localized headlines, captions and scene labels in `copy.json`. Popup text and behavior
come directly from `src/popup/`. The photographs are bundled from the YouTube Essentials
website (the three channel thumbnails are crops of its thumbnail sheet). Inter is distributed
under the license in `assets/Inter-LICENSE.txt`. Only the local build and export are automated.
