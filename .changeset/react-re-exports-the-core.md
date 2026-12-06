---
"@fragiola/data-grid-react": patch
---

The main entry re-exports the whole core (`createDataGridModel`, `createDataGridEngine`, the adapter helpers, every type, …), as its README says and as the Vue and Angular packages do: a React app installs and imports one package. Additive only: nothing that was exported changes, and `Column`, `ColumnGroup` and `ColumnOrGroup` stay the React-typed ones.
