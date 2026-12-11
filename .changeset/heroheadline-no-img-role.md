---
'@reuters-graphics/graphics-components': patch
---

`HeroHeadline` no longer passes `role="img"` to its image `GraphicBlock`, which hid the notes and ARIA description from screen readers. Its docs no longer pass `role="figure"`, since `GraphicBlock` now renders a `<figure>`.
