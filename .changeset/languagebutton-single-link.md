---
'@reuters-graphics/graphics-components': major
---

`LanguageButton` is now a single link instead of a `<button>` nested inside an `<a>`, which is invalid HTML. Screen readers announce one link instead of a link and a button, and keyboard users get one tab stop instead of two. It looks the same; the container is 2px shorter because the stray gap from the nesting is gone.

Breaking: the `translate-button` id is now on the `<a>`. Custom CSS written as `button#translate-button` should use `#translate-button`.
