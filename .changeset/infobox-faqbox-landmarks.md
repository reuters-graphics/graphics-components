---
'@reuters-graphics/graphics-components': patch
---

`InfoBox` and `FaqBox` now name their `<aside>` from their title, so screen reader users can find them in the landmarks list. `InfoBox` is only named when it has a `title` or `header`.

`FaqBox`'s title is now an `<h2>` instead of an `<h3>`, styled the same, so it no longer breaks the page's heading order when there's no `<h2>` above it.
