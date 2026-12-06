---
"@fragiola/data-grid-vue": patch
---

Fix: a part's `tabindex` written in a template (lower-case) overrides the grid's roving tab stop also once its cell is active, as `tabIndex` does and as in React and Angular; `colspan` and `rowspan` likewise.
