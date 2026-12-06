---
"@fragiola/data-grid": patch
---

Internal: pinned cells that register in a commit are placed from the scroll position the engine last read, instead of one read of the DOM (a forced layout) per cell. No API change.
