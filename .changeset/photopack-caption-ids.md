---
'@reuters-graphics/graphics-components': patch
---

`PhotoPack` only links a photo to its caption with `aria-labelledby` when the photo has a caption, so uncaptioned photos no longer point at a missing id. Default ids now come from `$props.id()`, so they match between the server and the browser.
