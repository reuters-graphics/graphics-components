---
'@reuters-graphics/graphics-components': patch
---

`LanguageButton` no longer overrides its visible text with `aria-label="Toggle article language"`, so screen readers and voice control use the label readers see. The button also sets `lang` to the language of its label, so the translated label is pronounced correctly.
