---
'@reuters-graphics/graphics-components': minor
---

Normalise the HTML structure of `SiteHeadline`, `Headline` and `HeroHeadline` so they share `.headline-wrapper > .headline-container > header.headline`. In `Headline` and `HeroHeadline`, the `class` prop and block margins now sit on `.headline-container`, and `.headline` moves to the inner `header`. Update custom selectors such as `.my-hero.headline` to `.my-hero.headline-container`.

Add an `embedded` prop to `Headline` and `SiteHeadline` that adds an `embedded` class to `.headline-container`, so embed pages can target it with CSS, e.g. `.headline-container.embedded { margin-top: 0; }`. `HeroHeadline` passes its `embedded` prop through to its headline.
