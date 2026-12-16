---
'@reuters-graphics/graphics-components': patch
---

`FeaturePhoto` now places its `<figcaption>` directly inside the `<figure>`, which makes the HTML valid, and names the figure from its caption instead of `aria-label="media"`.
