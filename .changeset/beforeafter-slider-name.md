---
'@reuters-graphics/graphics-components': patch
---

`BeforeAfter`'s slider is no longer nested inside a `<button>`, and it now has an accessible name (from `ariaLabel`) plus `aria-valuemin` and `aria-valuemax`. The caption wrapper is now a `div` instead of an `<aside>`. Default ids now come from `$props.id()`.

Visual change: the images no longer show the browser's default button border and padding, so they now fill the block width exactly.
