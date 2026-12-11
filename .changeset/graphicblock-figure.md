---
'@reuters-graphics/graphics-components': major
---

`GraphicBlock` now wraps the graphic in a `<figure>`, with the title and description in a `<figcaption>`. The figure is named from the title, so screen readers announce it as a figure called by its title.

Breaking changes:

- The title is now `<div class="graphic-title h3">` instead of an `<h3>`. It looks the same, but it no longer appears in the page's heading outline, which fixes Lighthouse's heading-order warning.
- String `notes` are now wrapped in `<div class="graphic-notes">` instead of `<aside>`. Notes styles now target `.graphic-notes p`, so custom `notes` snippets that used `<aside>` should use `<div class="graphic-notes">` instead.
- The `ariaLabel` prop no longer defaults to `'chart'`. It's only applied when there's no `title`.

Update custom CSS that targets `.graphic h3` to `.graphic-title`, and `.graphic aside` to `.graphic-notes`.
