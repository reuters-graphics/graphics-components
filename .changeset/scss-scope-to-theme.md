---
'@reuters-graphics/graphics-components': major
---

`scss/main.scss` now only styles content inside `Theme`, so it no longer restyles the rest of the page when reuters.com renders its own header, footer and ads around a graphic.

- `Theme`'s outer div gets a namespaced `reuters-graphics-theme` class alongside `theme`. The normalize reset, box-sizing and the default element styles (`p`, `h1`–`h6`, lists, `a`, `img`, `figure`, `blockquote`, `code` and so on) are scoped to `:where(.reuters-graphics-theme)`, so a project's own `.theme` class doesn't pull them in. `:where()` adds no specificity, so component and custom styles override them as before.
- `Theme` now sets the base font, size, line height, colour and font smoothing itself, instead of `body`, so the host page's `body` styles don't carry over. They're set on the inner `.theme-client-override` div, so client sites that override `--theme-*` variables there now reach plain text too, not just elements with their own styles.
- Only `@font-face`, `html { font-size: 100% }` and `body { margin: 0 }` still apply outside `Theme`.

Breaking:

- Elements outside `Theme` no longer get the reset or element styles. Wrap your page content in `Theme` (the graphics kit already does this).
- A fixed `color` or `font-*` set directly on `.theme` no longer reaches plain text inside it. Set the value through the `theme` prop instead.

`.theme` stays on the div so existing CSS that targets it keeps matching, but use `.reuters-graphics-theme` in new code.
