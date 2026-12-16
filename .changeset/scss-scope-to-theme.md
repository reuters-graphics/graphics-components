---
'@reuters-graphics/graphics-components': major
---

`scss/main.scss` now only styles content inside `Theme`, so it no longer restyles the rest of the page when reuters.com renders its own header, footer and ads around a graphic.

- The normalize reset, box-sizing and the default element styles (`p`, `h1`–`h6`, lists, `a`, `img`, `figure`, `blockquote`, `code` and so on) are scoped to `:where(.theme)`. `:where()` adds no specificity, so component and custom styles override them as before.
- `Theme` now sets the base font, size, line height, colour and font smoothing itself, instead of `body`, so the host page's `body` styles don't carry over.
- Only `@font-face`, `html { font-size: 100% }` and `body { margin: 0 }` still apply outside `Theme`.

Breaking: elements outside `Theme` no longer get the reset or element styles. Wrap your page content in `Theme` (the graphics kit already does this).
