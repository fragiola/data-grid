---
"@fragiola/data-grid": patch
"@fragiola/data-grid-react": patch
"@fragiola/data-grid-vue": patch
"@fragiola/data-grid-angular": patch
---

Fix: a root that unmounts releases what it bound. A model the app kept (through `gridRef`, or `useDataGrid()`) no longer calls the unmounted root's callbacks (`onActivePositionChange`, …) nor rebuilds its engine's view: Vue and Angular destroy the engine; React releases it and rearms it when its effects run again (StrictMode, a hidden Activity). No public API change.
