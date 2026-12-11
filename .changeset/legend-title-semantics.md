---
'@reuters-graphics/graphics-components': patch
---

`Legend`'s title is now a styled `div` instead of an `<h3>`, so it no longer breaks the page's heading order, and its id comes from `$props.id()` instead of a slug of the title, so two legends with the same title no longer share an id. The inner scale containers no longer carry `aria-label` on plain `div`s.
