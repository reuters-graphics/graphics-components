---
'@reuters-graphics/graphics-components': patch
---

`Table` fixes for screen readers:

- The filter `<select>` now has a label ("Filter {filterLabel}") and a unique id, so two filtered tables on one page no longer share `id="select--input"`.
- The table is named from its title. The title is now `<div class="table--header--title h3">` instead of an `<h3>`, so it looks the same but no longer breaks the page's heading order.
- The pagination counter no longer has an `aria-label` on a plain `div`; its visible "1-25 of …" text is read instead.
