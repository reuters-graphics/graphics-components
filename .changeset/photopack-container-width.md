---
'@reuters-graphics/graphics-components': patch
---

`PhotoPack` derives its `width` and `textWidth` types from the global `ContainerWidth` instead of redeclaring them, and exports the result as `PhotoPackWidth`. Accepted values are unchanged: `'normal' | 'wide' | 'wider' | 'widest' | 'fluid'`. Both props are now optional, matching their existing `'normal'` defaults.
