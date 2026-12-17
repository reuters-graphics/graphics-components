# @reuters-graphics/graphics-components

## 5.0.0

### Major Changes

- 5478987: The old grey scale (`--grey-50` to `--grey-950`) is no longer included by default. The Reuters Graphics greys (`--gfx-*`) replace it. Swap each old variable for its closest match in lightness:

  | Old                                      | New              |
  | ---------------------------------------- | ---------------- |
  | `--grey-50`, `--grey-100`                | `--gfx-white`    |
  | `--grey-200`, `--grey-300`               | `--gfx-grey-100` |
  | `--grey-400`                             | `--gfx-grey-200` |
  | `--grey-500`, `--grey-600`               | `--gfx-grey-400` |
  | `--grey-700`                             | `--gfx-grey-500` |
  | `--grey-800`, `--grey-900`, `--grey-950` | `--gfx-black`    |

  The new greys are neutral where the old ones were slightly blue. To keep the old values, import them: `@use '@reuters-graphics/graphics-components/scss/colours/primary/grey';`. `Legend`'s default no-data colour is now `--gfx-grey-100`.

- 5fddb5e: `GraphicBlock` now wraps the graphic in a `<figure>`, with the title and description in a `<figcaption>`. The figure is named from the title, so screen readers announce it as a figure called by its title.

  Breaking changes:

  - The title is now `<div class="graphic-title h3">` instead of an `<h3>`. It looks the same, but it no longer appears in the page's heading outline, which fixes Lighthouse's heading-order warning.
  - String `notes` are now wrapped in `<div class="graphic-notes">` instead of `<aside>`. Notes styles now target `.graphic-notes p`, so custom `notes` snippets that used `<aside>` should use `<div class="graphic-notes">` instead.
  - The `ariaLabel` prop no longer defaults to `'chart'`. It's only applied when there's no `title`.

  Update custom CSS that targets `.graphic h3` to `.graphic-title`, and `.graphic aside` to `.graphic-notes`.

- 71c3909: `LanguageButton` is now a single link instead of a `<button>` nested inside an `<a>`, which is invalid HTML. Screen readers announce one link instead of a link and a button, and keyboard users get one tab stop instead of two. It looks the same; the container is 2px shorter because the stray gap from the nesting is gone.

  Breaking: the `translate-button` id is now on the `<a>`. Custom CSS written as `button#translate-button` should use `#translate-button`.

- b0adb41: Raise the `svelte` peer dependency to `^5.20.0`. Components now use `$props.id()` to generate ids that match between the server and the browser.

### Minor Changes

- a401def: Adds the Reuters Graphics colour palette. Categorical colours and greys (`--gfx-*`) are included by default. Every sequential ramp and diverging scale is a separate import from `scss/colours/`, e.g. `scss/colours/sequential-rust`. The map colours and the U.S. politics colours are thematic palettes, imported from `scss/colours/thematic/maps` and `scss/colours/thematic/us-politics`. The same values are exported from a new `colours` entry point, one named export per palette, e.g. `import { categorical, sequentialRust } from '@reuters-graphics/graphics-components/colours'`. The existing primary and thematic palettes are exported there too, so every colour has a JS import: primary scales as objects keyed by step (`blue[500]` for `--blue-500`), and thematic palettes keyed like their CSS names (`tr.darkOrange`, `nord.frost2`, `maps.fillLand`, `usPolitics.repWin`).

  Also adds six map patterns — hatch, dots, cross-hatch, reverse hatch, sparse hatch and sparse dots — for marking a shape's status over its colour. Import them like a palette from `scss/colours/patterns`: each `--gfx-*-pattern` variable is a tiling image for HTML backgrounds. SVG shapes use the same names as `fill="url(#gfx-hatch-pattern)"`, after adding the definitions to the page once with the new `PatternDefs` component, or `patternDefs` from `colours` outside Svelte. Each pattern carries a grey and a white ink, so one pattern reads over light and dark fills. The Storybook colours intro also offers downloads of the palette for design tools: an Adobe swatch file (`.ase`), an Illustrator swatch library (`.ai`) with the colours and the patterns, and a QGIS style (`.xml`) and palette (`.gpl`).

### Patch Changes

- 1a89533: `BeforeAfter`'s slider is no longer nested inside a `<button>`, and it now has an accessible name (from `ariaLabel`) plus `aria-valuemin` and `aria-valuemax`. The caption wrapper is now a `div` instead of an `<aside>`. Default ids now come from `$props.id()`.

  Visual change: the images no longer show the browser's default button border and padding, so they now fill the block width exactly.

- c60828b: `Byline` wraps its byline and dateline in `<div class="article-metadata">` instead of `<aside>`. Authors and dates are core article metadata, and Firefox Reader View strips asides. Custom CSS targeting `.article-metadata` still works; selectors written as `aside.article-metadata` need updating.
- bc80838: Redesign `LanguageButton` as a subtle text link instead of a filled button: sentence case, `text-secondary` text with a dotted underline, and `text-primary` on hover. It uses the theme's colour tokens, so it also works on dark themes.
- 5194b36: `FeaturePhoto` now places its `<figcaption>` directly inside the `<figure>`, which makes the HTML valid, and names the figure from its caption instead of `aria-label="media"`.
- c340d85: `Framer`'s resizer buttons, drag handle and home link now have accessible names, and the preview iframe has a `title`.
- 425735e: `HeroHeadline` no longer passes `role="img"` to its image `GraphicBlock`, which hid the notes and ARIA description from screen readers. Its docs no longer pass `role="figure"`, since `GraphicBlock` now renders a `<figure>`.
- 38f9c51: `InfoBox` and `FaqBox` now name their `<aside>` from their title, so screen reader users can find them in the landmarks list. `InfoBox` is only named when it has a `title` or `header`.

  `FaqBox`'s title is now an `<h2>` instead of an `<h3>`, styled the same, so it no longer breaks the page's heading order when there's no `<h2>` above it.

- 59665e5: `LanguageButton` no longer overrides its visible text with `aria-label="Toggle article language"`, so screen readers and voice control use the label readers see. The button also sets `lang` to the language of its label, so the translated label is pronounced correctly.
- 3689eee: `Legend`'s title is now a styled `div` instead of an `<h3>`, so it no longer breaks the page's heading order, and its id comes from `$props.id()` instead of a slug of the title, so two legends with the same title no longer share an id. The inner scale containers no longer carry `aria-label` on plain `div`s.
- 82ee5db: `PhotoPack` only links a photo to its caption with `aria-labelledby` when the photo has a caption, so uncaptioned photos no longer point at a missing id. Default ids now come from `$props.id()`, so they match between the server and the browser.
- 5ae4211: `PhotoPack` derives its `width` and `textWidth` types from the global `ContainerWidth` instead of redeclaring them, and exports the result as `PhotoPackWidth`. Accepted values are unchanged: `'normal' | 'wide' | 'wider' | 'widest' | 'fluid'`. Both props are now optional, matching their existing `'normal'` defaults.
- 6156a85: `SearchInput`'s clear control is now a real `<button>` named "Clear search". It no longer clears the search on every key release, so tabbing past it keeps the query.
- f4e2cdb: `Table` fixes for screen readers:

  - The filter `<select>` now has a label ("Filter {filterLabel}") and a unique id, so two filtered tables on one page no longer share `id="select--input"`.
  - The table is named from its title. The title is now `<div class="table--header--title h3">` instead of an `<h3>`, so it looks the same but no longer breaks the page's heading order.
  - The pagination counter no longer has an `aria-label` on a plain `div`; its visible "1-25 of …" text is read instead.

- b0ab4c3: `TemperatureToggle`'s inactive unit now uses `--tr-medium-grey` (#666666) instead of `#999`, raising its contrast on white from 2.84:1 to 5.74:1.
- 9f7f204: `ToolsHeader`'s logo link now has an accessible name, "Reuters Graphics home".
- ef92798: `Video`'s play/pause control now has an accessible name that follows its state: "Play video", "Pause video" or "Replay video". The inner `role="figure"` is removed, since `GraphicBlock` now provides the figure.

## 4.18.0

### Minor Changes

- 7aef23a: Normalise the HTML structure of `SiteHeadline`, `Headline` and `HeroHeadline` so they share `.headline-wrapper > .headline-container > header.headline`. In `Headline` and `HeroHeadline`, the `class` prop and block margins now sit on `.headline-container`, and `.headline` moves to the inner `header`. Update custom selectors such as `.my-hero.headline` to `.my-hero.headline-container`.

  Add an `embedded` prop to `Headline` and `SiteHeadline` that adds an `embedded` class to `.headline-container`, so embed pages can target it with CSS, e.g. `.headline-container.embedded { margin-top: 0; }`. `HeroHeadline` passes its `embedded` prop through to its headline.

## 4.17.0

### Minor Changes

- 5fe0041: Add a reusable MapStatusOverlay for loading and error messages over maps.

### Patch Changes

- 49e2ffd: Add a map composition example with a loading overlay, legend, and locator inset.

## 4.16.0

### Minor Changes

- 9481e20: Add a reusable expand/collapse button and collapsible text with section subheads to InfoBox. Expose static margin Sass mixins for applying spacing tokens within component styles.

## 4.15.0

### Minor Changes

- ed3e8ed: Add LoadingLogo and LoadingDots for shared loading presentation. LoadingLogo
  provides a slow-turning Kinesis mark in block and inline sizes, with an optional
  visible label. LoadingDots provides three gently lifting periods for compact
  placements. Both include descriptive screen-reader messages, optional parent-owned
  announcements, colour controls, and static presentation for reduced motion.

## 4.14.1

### Patch Changes

- 494ce1d: Export `setTileMapContext` so custom map wrappers can provide context to TileMap child components.

## 4.14.0

### Minor Changes

- e71f5ae: Expose read-only TileMap context, inline styles and advanced MapLibre options for custom layer integrations.

### Patch Changes

- e1cef79: Add a deck.gl composition showing how reusable, late-mounted overlays can use TileMap context.
- decee0a: Expand the deck.gl overlay composition with standard deck.gl options and a building-selection example.
- dfc0388: Add a deck.gl composition showing reusable, accessible data animation with a stable overlay.
- 4c45f43: Document how to render an interleaved deck.gl building layer inside TileMap.

## 4.13.0

### Minor Changes

- 01937ca: Add `InsetMap`, a static SVG locator inset, and `InsetMapFeature`, a child component for composing an inset from several places or sub-country areas by passing each its own `geometry`.

## 4.12.0

### Minor Changes

- bfcc4bf: Add the `LocalDateTime` component and consolidate date/time formatting into a single shared engine at `src/utils/datetime/`.

  **New: `LocalDateTime`.** Prints an instant AP style in the reader's own timezone, falling back to GMT until the browser's zone is detected. A `display` prop chooses a clock time (`7:00 a.m. EST`), a calendar date (`Jan. 15, 2024`) or both (`Jan. 15, 2024, 7:00 a.m. EST`). Screen readers get an unabbreviated, spelled-out version in a visually hidden sibling, since `Jan.` and `EST` read badly aloud. `relative` prints a duration instead when the datetime is close enough to now, and `relativeWithinHours` (default 24) sets how close that has to be — raise it for a live blog, where "3 days ago" reads better than a clock time. `showYear` accepts `'auto'` to omit the year on dates in the current year, resolved in the rendering timezone.

  **New exported helpers**, all timezone-aware and framework-free:

  - `formatApTime`, `formatApDate`, `formatApDateTime` — visible, AP-style output. `formatApDate` is byte-identical to journalize's `apdate`, asserted against journalize in a unit test, but resolved in an explicit zone rather than the executing machine's.
  - `formatAccessibleTime`, `formatAccessibleDate`, `formatAccessibleDateTime` — spelled-out counterparts taking the same options.
  - `formatRelativeTime`, `resolveTimeZoneLabel`, `detectLocalTimeZone`.
  - `isValidDate`, `isSameDay`, `zonedDateKey` — zone-aware comparison, replacing three near-identical private copies. `isValidDate` also fixes a bug those copies shared: `!Date.parse(v)` rejected the Unix epoch as invalid.
  - `isWithinRelativeWindow` and `DEFAULT_RELATIVE_WINDOW_HOURS` — the same relative-vs-absolute decision `<LocalDateTime relative>` makes, so a hand-composed dateline doesn't have to re-derive the threshold.
  - Types: `LocalDateTimeProps`, `DateTimeDisplay`, `ShowYear`, `TimePrecision`, `TimeZoneLabel`, `FormatApTimeOptions`, `FormatApDateOptions`, `FormatApDateTimeOptions`.

  **Changed: `formatTime` output.** It is now a wrapper over `formatApTime`, so it returns AP style (`9:05 a.m. EST`) rather than a locale-dependent string. Previously it called `toLocaleTimeString([])`, taking its hour cycle from the viewer's machine — the same instant rendered `09:05 AM UTC` for an `en-US` reader and `09:05 UTC` (24-hour, no meridiem) for an `en-GB` one — and accepted no timezone, so server rendering emitted whatever zone the build machine sat in. It now takes an optional second argument (`{ timeZone, precision, showTimeZone }`) and defaults to the reader's detected zone, falling back to GMT. Existing single-argument calls keep working, but **the rendered text changes**, which affects the datelines in `Byline`, `Headline`, `HeroHeadline`, `SiteHeadline` and `BlogPost`.

  Prefer `<LocalDateTime>` over `formatTime` for a dateline: it resolves the zone in an effect rather than at render time, so it doesn't change text between the server paint and the client.

## 4.11.1

### Patch Changes

- 8556841: Wire up MapLibre 6's web worker. MapLibre 6 loads its worker as a separate file
  whose URL it builds at runtime, so bundlers never emit it and every TileMap
  rendered blank. `TileMap` now points MapLibre at a worker asset emitted through
  Vite's worker pipeline, and `configureMaplibreWorker` is exported for sites that
  build their own MapLibre map.

## 4.11.0

### Minor Changes

- 0dbd1fe: Add opt-in 3D terrain to `TileMap` via `terrain` and `pitch` props, plus `enableTerrain`/`disableTerrain` for raw MapLibre maps. Switching terrain on reveals the high-detail shaded relief and leaves the globe projection, which cannot render a terrain mesh. Maps that don't ask for terrain are unchanged. Upgrades `maplibre-gl` to 6.3.

## 4.10.2

### Patch Changes

- 033d187: Document how to enable the Reuters-hosted `reuters-world-terrain` 3D terrain source in `TileMap`, with a live Storybook example.

## 4.10.1

### Patch Changes

- f4740c8: Add ArcDatawrapperColumns for ArcCluster two-column Datawrapper embeds, including bundled layout CSS, Datawrapper postMessage resizing behavior, and docs/story updates.

## 4.10.0

### Minor Changes

- c3c1342: Add a framework-agnostic Mapbox v6 `reverseGeocode()` helper and an interactive TileMap example.

## 4.9.0

### Minor Changes

- 8ecf21c: Add `onbeforetoggle` pre-mutation hook to `TemperatureToggle`.

  Exposes an optional `onbeforetoggle?: (next: TemperatureUnit) => void` prop that runs synchronously immediately before `state.set(next)` commits the unit change. Callers can use it to pre-sync external renderers — charts, MapLibre layers, canvas overlays — before the reactive Svelte tree re-renders. A thrown error is not swallowed: it propagates up the call stack and prevents the state mutation and all canonical side-effects (attribute, localStorage, window event). Omitting the prop is fully backward-compatible; no existing behaviour changes.

## 4.8.1

### Patch Changes

- c38eced: `BeforeAfter`: fix `ReferenceError: DOMRect is not defined` on SSR. The `imgOffset` state initializer called `new DOMRect()`, a browser-only API that also runs during server rendering; it now initializes with a plain object literal instead. Fixes #453.

## 4.8.0

### Minor Changes

- 5f6c628: Add a reusable `SegmentedToggle` radio control for choosing one option from a small set.

## 4.7.0

### Minor Changes

- 95a6fe3: `TileMapCallout`: add a `surface="bare"` prop and make surface theming purge-safe.

  - New `surface` prop: `"filled"` (default) keeps the themed box; `"bare"` removes the background, border, shadow and padding so you can render your own pre-styled container inside the callout (the marker, leader line and positioning still apply).
  - The surface theming custom properties (`--tile-map-callout-surface-background`, `--tile-map-callout-border-colour`, `--tile-map-callout-shadow`, `--tile-map-callout-colour`, `--tile-map-callout-surface-max-width`) are now consumed with inline fallbacks and are no longer declared on the element. Consumers can override them from their own wrapper class and have the value cascade in — no specificity fight, and no need to target the internal `.callout-surface`, which downstream CSS purging (e.g. PurgeCSS) can strip. Default rendering is unchanged.

## 4.6.1

### Patch Changes

- 4809967: `TileMapCallout`: repair the `Props` interface and component doc comment that automated review-suggestion commits had mangled in #464 (the `leaderWidth` prop declaration was dropped, leaving a dangling JSDoc block that broke `svelte-check` and lint). Restores the correct, formatted source; no runtime behaviour change from the intended #464 feature.

## 4.6.0

### Minor Changes

- 985e036: `TileMapCallout`: restore the compact leader line as the default and make it configurable. The leader now defaults to a 14×14px line with a 3px dot (matching the original callout it replaced) instead of the longer 32×28px/4px line. New `leaderWidth`, `leaderHeight` and `dotRadius` props (all in px) tune the leader per callout, and the SVG geometry and the surface's offset are now derived from a single source so they can no longer drift apart.

## 4.5.2

### Patch Changes

- f7d4810: Add a concise one-line description to the `@component` doc comment of every exported component, following the format set by `SEO` and `EmbedMetadata`. These surface in editor type hints and in the generated LLM docs component table, and each preserves its existing "Read the docs." link.

## 4.5.1

### Patch Changes

- a4c8e0c: Add `EmbedMetadata` component, a stripped-down alternative to `SEO` for embed pages. It sets a canonical link, `og:url`, `og:image` and a `noindex, nofollow, noarchive` robots tag, and mounts a `PymChild` instance for embed resizing.

  Move the `SEO` and `EmbedMetadata` stories into a new `Components/Page metadata` category in Storybook.

## 4.5.0

### Minor Changes

- 47b64d0: Add `TileMapCallout`, a MapLibre-aware callout component that can be rendered as a child of `TileMap` and attached to a longitude/latitude coordinate without custom MapLibre glue.

## 4.4.0

### Minor Changes

- fd6caaf: Add the `ArcCluster` kit for recreating a Reuters.com homepage "cluster" inside Arc's graphics container module. Drop a graphic into `ArcCluster`'s `header`, `stage` and `footer` snippets and use `ArcHeader` for a homepage-style title block. `ArcCluster` loads the version of the Reuters Knowledge font that Reuters.com uses automatically; `ArcFonts` is also exported for loading that font on its own.

## 4.3.0

### Minor Changes

- 3bb4ca8: Add a `FaqBox` component: an accessible, collapsible list of frequently asked questions built on native `<details>`/`<summary>` disclosures. Questions collapse by default and each answer is a markdown string (inline links and emphasis supported). Malformed entries (missing or whitespace-only question or answer) are skipped, and the whole section is omitted when no valid items remain. Supports `title`, `width`, `class` and `id` props.

## 4.2.1

### Patch Changes

- c7f5e5e: Tighten the vertical spacing on the article's closing furniture so the gaps are smaller and uniform. `InfoBox`, `EndNotes`, `BioBox`, `ShareBar` and `ReferralBlock` now default to a tighter `fmy-5` rhythm instead of the `fmy-6`/`fmy-8`/`fmb-8` margins.

  Add a new `Compositions/Article` Storybook reference that assembles a complete graphics page — headline, body text, a feature photo, a graphic block, a video, and the closing furniture (info box, end notes, share bar, bio box and referral block) — from a single typed `content` object. It ships light and dark-theme variants plus a smoke-test play function to document the standard article-well rhythm end to end.

## 4.2.0

### Minor Changes

- 6b49d17: Improve `SEO` component to better align with Reuters article SEO conventions:

  - Add `robots` (`noarchive, max-image-preview:large`) so search engines show large thumbnail previews, matching reuters.com.
  - Add Open Graph `article:*` tags (`published_time`, `modified_time`, `section`, `author`, `tag`), plus `og:updated_time`, `og:locale`, and `og:image:alt`/`width`/`height`.
  - Add `<meta name="author">` and `news_keywords`.
  - Enrich the `NewsMediaOrganization` JSON-LD with `sameAs`, `address`, `parentOrganization` and editorial-standards policies (publishing principles, ethics, corrections, diversity, fact-checking) as E-E-A-T trust signals; use the 512×512 logo.
  - Add `description` to the `NewsArticle` JSON-LD, and inline the publisher name + logo (in addition to the `@id` link) so the article validates standalone in Google's Rich Results Test.
  - Fix invalid structured data: never emit empty dates (`dateModified` falls back to `publishTime`), omit empty `author`/`creator`, and derive `copyrightYear` from `publishTime` instead of the current date.
  - Resolve relative share image paths to absolute URLs.
  - Add `hreflang` support via a new `alternates` prop for multi-language graphics, emitting `rel="alternate"` links and matching `og:locale:alternate` tags so Google serves the right language per region and treats versions as one story.
  - New optional props: `articleSection`, `keywords`, `locale` (defaults to `en_GB`), `shareImgWidth`, `shareImgHeight`, `alternates`.
  - Switch Twitter handle to `@Reuters`.

## 4.1.0

### Minor Changes

- 5718b8d: Add a temperature-unit toolkit: `Temperature` (flash-free °C/°F display) and `TemperatureToggle` components, plus the framework-agnostic helpers they build on — locale-aware default detection (`resolveDefaultUnit`, `browserDefaultUnit`), a SvelteKit `handle` (`createUnitBootstrapHandle`) that injects a pre-paint bootstrap into `<head>` for flash-free rendering, localStorage persistence, and a Svelte 5 reactive store (`TemperatureUnitState`, `defaultUnitState`). Values go in as Celsius and render in the reader's preferred unit, kept in sync across every component and cross-bundle listener via a shared `temperature-unit-changed` event.

## 4.0.0

### Major Changes

- 8f35a9d: **Breaking:** Replace the `base` string prop with a `resolve` function prop on `LanguageButton`, `BlogTOC`, and `BlogPost`. Instead of passing SvelteKit's (now-deprecated) `base` path string, pass its `resolve` function from `$app/paths` — the components call it internally to build links against your project's base path.

  ```svelte
  <script>
    import { resolve } from '$app/paths';
  </script>

  <!-- Before -->
  <LanguageButton {locale} {embedded} {base} />
  <!-- After -->
  <LanguageButton {locale} {embedded} {resolve} />
  ```

  The `resolve` prop defaults to an identity function, preserving the previous default (`base=""`) behavior when it isn't passed.

  **Fix:** `BlogPost` (and its `CopyLink`/`PostHeadline`) no longer throw `RangeError: Invalid time value` when rendered without a valid `publishTime`. The internal `getShortDate` helper now returns an empty string for a missing or invalid date instead of crashing.

  Docs also migrated off the deprecated `$app/paths` exports `assets`/`base` to the new `asset()`/`resolve()` functions, and fixed a stale `$app/env` import (now `$app/environment`). Static-content stories were updated to the `asChild` prop required by the Storybook 10 / `@storybook/addon-svelte-csf` 5 upgrade (57 stories across 24 components), which otherwise re-rendered the meta component with empty args — producing duplicate/blank previews and the `BlogPost` crash above.

## 3.10.1

### Patch Changes

- e250fba: Fix: include `dist/llm-docs/` in published package by adding `generate:llm-docs` to the `prepare` lifecycle script. Previously `svelte-package` cleared `dist/` when `prepare` ran before packing, wiping the llm-docs that the `build` step had generated.

## 3.10.0

### Minor Changes

- a7ba476: Add LLM documentation generation pipeline and consumer CLI.

  A new build-time pipeline extracts component props, Storybook story examples, MDX prose, and SCSS token/colour data into structured markdown files suitable for use as LLM context. The generated docs ship inside the npm package and a new bin script copies them into consuming projects.

  **New `pnpm generate:llm-docs` script** — runs automatically as part of `pnpm build`, produces `dist/llm-docs/` containing:

  - `components/*.md` — per-component props tables, TypeScript types, and usage examples
  - `guides/*.md` — integration guides extracted from MDX, plus colour palette tables and spacing/typography token reference generated from SCSS source
  - `index.md` — library overview

  **New `npx graphics-components-llm-docs` bin** — copies `dist/llm-docs/` to `./llms/graphics-components/` in a consuming project and creates or updates `CLAUDE.md` with a pointer to the docs.

## 3.9.0

### Minor Changes

- 8732425: Geocoder: add configurable `minLength` and `debounceMs` props (defaults
  unchanged at 2 chars / 300 ms). Raising them reduces the number of paid Mapbox
  geocoding requests made per search — each keystroke past the debounce window
  bills a request.

## 3.8.0

### Minor Changes

- 333f01f: **TileMap:** add label-legibility controls for data overlays.

  - `TileMapLayer` gains a `beneathLabels` boolean that inserts the layer just
    below the basemap's first symbol (label) layer, so place names stay readable
    on top of a colored fill — without needing to know the style's label-layer id
    (an explicit `beforeId` still takes precedence).
  - `TileMap` gains an `emphasizeLabels` boolean that darkens the basemap's
    `place` labels and adds a strong white halo on map load. Both degrade
    gracefully (no-ops) on styles without the expected symbol layers.

## 3.7.0

### Minor Changes

- 5858d14: Add `ShareBar` component — a row of X, Facebook, LinkedIn, Email and Copy link share buttons plus an optional "Purchase Licensing Rights" button, echoing the share toolbar on Reuters.com stories.

## 3.6.0

### Minor Changes

- cda3bf9: Add `BioBox`, an accessible author-bio box that echoes the contributor box at the bottom of Reuters.com stories. Each author can show a name, job title, short bio, avatar (falling back to the Reuters Kinesis logo) and a row of contact/social links. Social links reflow below the bio text on narrow screens. Also exports the supporting `Bio` and `SocialLinks` components and the `Author`, `SocialLink` and `SocialPlatform` types.
- 01384da: Add a `stories` prop to `ReferralBlock` so you can supply your own hand-picked referrals instead of fetching recent stories from Reuters.com. Extract the single-card markup into a new exported `Referral` component for reuse in other layouts, and export `ReferralItem` and `LinkTarget` types.

### Patch Changes

- d4f605f: Reduce `InfoBox` interior inline padding on mobile. The fluid `fpx-6` padding kept a ~2.25rem minimum that squeezed the text in narrow viewports; it now tightens to the page gutter (1rem) below 768px.

## 3.5.0

### Minor Changes

- 1c5ef34: Add Legend component for maps and data displays, with threshold, continuous, diverging, categorical, and proportional-symbols modes and an optional no-data swatch.
- 1c5ef34: Add an optional `legend` snippet to `TileMap` so a legend and map can share a single `GraphicBlock`, with one title and the standard block spacing, instead of being stacked as separate blocks.

## 3.4.1

### Patch Changes

- f751e94: Adds trailing slash to LanguageButton

## 3.4.0

### Minor Changes

- f8616ed: Add Geocoder component for autocomplete location search using Mapbox Geocoding v6 API

## 3.3.4

### Patch Changes

- f1694a0: Adds LanguageButton component

## 3.3.3

### Patch Changes

- 5c65e67: Adds byline translation examples

## 3.3.2

### Patch Changes

- d3c501d: Switch casting as GeoJSON to data property

## 3.3.1

### Patch Changes

- b924478: Updates to blog component styles

## 3.3.0

### Minor Changes

- 8abe183: Adds graphics blog components

## 3.2.1

### Patch Changes

- 94c2346: Fixes fontface definitions for Newsreader typeface to fix issue with bold and bolder weights.

## 3.2.0

### Minor Changes

- df7c622: Adding a basic pmtiles map component

## 3.1.0

### Minor Changes

- 0f9248c: Replaces FreightText with Newsreader Text font

## 3.0.27

### Patch Changes

- 6dc6e54: Removes demo files, docs and stories from the published package.

## 3.0.26

### Patch Changes

- 27d07e4: Adds Lottie component
- f9aec45: Adds HorizontalScroller component

## 3.0.25

### Patch Changes

- 257f967: Updates svelte-fa version

## 3.0.24

### Patch Changes

- 0fce4cd: Removes dev from $app/environment

## 3.0.23

### Patch Changes

- 022d0dc: Test downstream notification workflow with updated reusable workflow

## 3.0.22

### Patch Changes

- bf550d5: Test downstream workflow notification system

## 3.0.21

### Patch Changes

- a2e6e8d: Fixes a bug in PhotoPack that on earlier iPhones would break. Also adds smarter default layouts based on the number of images in the pack and the max width of the PhotoPack.

## 3.0.20

### Patch Changes

- 6d5c152: Removes stray Google Analytics loading call so GA is only loaded via Google Tag Manager.

## 3.0.19

### Patch Changes

- 627f267: Enhances progress reactivity for ScrollerVideo

## 3.0.18

### Patch Changes

- 1402aac: Fix for GTM tags

## 3.0.17

### Patch Changes

- cd0dc83: Updates analytics scripts to work with GDPR-compliant GTM container

## 3.0.16

### Patch Changes

- 2b6b4f4: Fixes prettifyDate to format Aug, Oct-Dec

## 3.0.15

### Patch Changes

- 68b51a1: Adds util function prettifyDate

## 3.0.14

### Patch Changes

- fdc3c6b: Moves dependencies to dependencies from devDependencies

## 3.0.13

### Patch Changes

- 36d5896: Adds ScrollerVideo

## 3.0.12

### Patch Changes

- 771ccb4: Fixes sizing issue for Framer

## 3.0.11

### Patch Changes

- 31caab2: Fix typos in Scroller

## 3.0.10

### Patch Changes

- cf7e513: Updated oneTrustId to production ID

## 3.0.9

### Patch Changes

- 18e49eb: renames Theme and CustomTheme types

## 3.0.8

### Patch Changes

- bdf3918: Updates Visible to allow unit specification for top, bototm, right, left and adds a demo

## 3.0.7

### Patch Changes

- f80e450: Removes Parsely page analytics

## 3.0.6

### Patch Changes

- a205a35: Adds new Headpile component.

## 3.0.5

### Patch Changes

- f41f79b: Creates ScrollerBase component, which is used in Scroller and can be used to make custom scrollytelling components.

## 3.0.4

### Patch Changes

- 06beea8: Update tokens and component layouts to accomodate margins and paddings for RTL webpages

## 3.0.3

### Patch Changes

- c074a18: Allows step.background to be undefined

## 3.0.2

### Patch Changes

- 737f2e1: Adds a simple dropdown option to search embeds for Framer
- a032218: Don't fetch referrals on non-dotcom domains
- 2d4a641: Cleans up a spare console log left in
- c91807e: a11y fixes for SiteHeader and SiteFooter
- b13463f: fixes for Ad types that were colliding with their component names and a bug in the Framer Resizer
- a48d333: Ignore hydration mismatch in SEO component ld+json

## 3.0.1

### Patch Changes

- 93a41f3: Exposes bindable props for the Scroller component

## 3.0.0

### Major Changes

- 7432131: Svelte 5.0+ components.

  #### What's in it?

  3.0 updates all graphics components to [Svelte 5 syntax](https://svelte.dev/docs/svelte/v5-migration-guide).

  Components are now only compatible with Svelte 5-based versions of the graphics kit, starting with [1.1.0](https://github.com/reuters-graphics/bluprint_graphics-kit/blob/main/CHANGELOG.md#110).

## 2.0.3

### Patch Changes

- 50f4320: Updates favicons for new kinesis

## 2.0.2

### Patch Changes

- 64b6d88: Fix for changed thumbnail API schema

## 2.0.1

### Patch Changes

- ca278c4: ReferralBlock checks if a referral is for the current page and doesn't include it if so.

## 2.0.0

### Major Changes

- 3e20529: Removes Google Docs-based utils in favour of ArchieML/RNGS.io examples.

### Patch Changes

- a5ad543: Docs syntax highlighting and organisation
- 06b4d48: Updates ReferralBlock and SiteFooter
- b44ed64: Reuters Graphics logo refresh
- 05b80fd: Patches up component docs links

## 1.1.7

### Patch Changes

- 9dec472: Background change to action workflows...

## 1.1.6

### Patch Changes

- d7d88e1: Adds parsely analytics

## 1.1.5

### Patch Changes

- 2217848: Adds a skip link to the header component

## 1.1.4

### Patch Changes

- 4788ee2: Adds Dotcom Knowledge font aliases needed for ads

## 1.1.3

### Patch Changes

- 146b970: Fixes "more" menu options

## 1.1.2

### Patch Changes

- d459852: Ads will collapse if unfulfilled

## 1.1.1

### Patch Changes

- 23b001b: Excludes Google ads from iframe reset

## 1.1.0

### Minor Changes

- 6e2b8a7: Updates Storybook and makes Svelte 4 minimum.
