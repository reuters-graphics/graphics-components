---
'@reuters-graphics/graphics-components': patch
---

`Byline` wraps its byline and dateline in `<div class="article-metadata">` instead of `<aside>`. Authors and dates are core article metadata, and Firefox Reader View strips asides. Custom CSS targeting `.article-metadata` still works; selectors written as `aside.article-metadata` need updating.
