---
'@reuters-graphics/graphics-components': minor
---

Adds `ArcRendering`, which tells Arc XP how to render a page published on reuters.com: whether to wrap it in the reuters.com shell, whether it's paywalled, and whether to show the leaderboard ad. It writes this as JSON-LD in the page `<head>`.

Inside `ArcRendering` with `shell` on, `Article` no longer renders its own `<main>`, because the reuters.com shell provides one. Pages that don't use `ArcRendering` are unchanged.
