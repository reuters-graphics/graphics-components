---
'@reuters-graphics/graphics-components': major
---

The old grey scale (`--grey-50` to `--grey-950`) is no longer included by default. The Reuters Graphics greys (`--gfx-*`) replace it. Swap each old variable for its closest match in lightness:

| Old                                      | New              |
| ---------------------------------------- | ---------------- |
| `--grey-50`, `--grey-100`                | `--gfx-white`    |
| `--grey-200`, `--grey-300`               | `--gfx-grey-100` |
| `--grey-400`                             | `--gfx-grey-200` |
| `--grey-500`, `--grey-600`               | `--gfx-grey-400` |
| `--grey-700`                             | `--gfx-grey-500` |
| `--grey-800`, `--grey-900`, `--grey-950` | `--gfx-black`    |

The new greys are neutral where the old ones were slightly blue. To keep the old values, import them: `@use '@reuters-graphics/graphics-components/scss/colours/primary/grey';`. `Legend`'s default no-data colour is now `--gfx-grey-100`.
