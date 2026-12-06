# @fragiola/data-grid-react

## 0.1.1

### Patch Changes

- [#183](https://github.com/fragiola/data-grid/pull/183) [`39b198f`](https://github.com/fragiola/data-grid/commit/39b198fff1b31296f90d6d63053f4fac3b6e755b) Thanks [@maurodesouza](https://github.com/maurodesouza)! - The main entry re-exports the whole core (`createDataGridModel`, `createDataGridEngine`, the adapter helpers, every type, …), as its README says and as the Vue and Angular packages do: a React app installs and imports one package. Additive only: nothing that was exported changes, and `Column`, `ColumnGroup` and `ColumnOrGroup` stay the React-typed ones.

- [#183](https://github.com/fragiola/data-grid/pull/183) [`7e5131a`](https://github.com/fragiola/data-grid/commit/7e5131a3db3ecf821782d694fe41efa0e5a1b258) Thanks [@maurodesouza](https://github.com/maurodesouza)! - Fix: a root that unmounts releases what it bound. A model the app kept (through `gridRef`, or `useDataGrid()`) no longer calls the unmounted root's callbacks (`onActivePositionChange`, …) nor rebuilds its engine's view: Vue and Angular destroy the engine; React releases it and rearms it when its effects run again (StrictMode, a hidden Activity). No public API change.
- Updated dependencies [[`546c601`](https://github.com/fragiola/data-grid/commit/546c60133d13b6122d105fefdd673f7b7a529775), [`7e5131a`](https://github.com/fragiola/data-grid/commit/7e5131a3db3ecf821782d694fe41efa0e5a1b258), [`437606f`](https://github.com/fragiola/data-grid/commit/437606f91c4e08e483ec864f30a986cf66152b11)]:
  - @fragiola/data-grid@0.1.1

## 0.1.0

### Minor Changes

- [#169](https://github.com/fragiola/data-grid/pull/169) [`f7d8901`](https://github.com/fragiola/data-grid/commit/f7d8901a4d8afebffaa4476f24a1c8e8774cc470) Thanks [@maurodesouza](https://github.com/maurodesouza)! - First release. `@fragiola/data-grid-react` is the React 19 adapter: the unstyled `DataGrid.*` primitives (render the grid as a `<table>`, as `<div>`s or anything else, with `render` to swap an element and state as `data-*` and ARIA), the hooks, `useLocalRows` for rows in memory, every feature's entry point with its hooks, and the whole core re-exported, so a React app installs this one package.

### Patch Changes

- Updated dependencies [[`f7d8901`](https://github.com/fragiola/data-grid/commit/f7d8901a4d8afebffaa4476f24a1c8e8774cc470)]:
  - @fragiola/data-grid@0.1.0
