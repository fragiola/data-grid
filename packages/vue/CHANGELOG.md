# @fragiola/data-grid-vue

## 0.1.1

### Patch Changes

- [#183](https://github.com/fragiola/data-grid/pull/183) [`7e5131a`](https://github.com/fragiola/data-grid/commit/7e5131a3db3ecf821782d694fe41efa0e5a1b258) Thanks [@maurodesouza](https://github.com/maurodesouza)! - Fix: a root that unmounts releases what it bound. A model the app kept (through `gridRef`, or `useDataGrid()`) no longer calls the unmounted root's callbacks (`onActivePositionChange`, …) nor rebuilds its engine's view: Vue and Angular destroy the engine; React releases it and rearms it when its effects run again (StrictMode, a hidden Activity). No public API change.

- [#183](https://github.com/fragiola/data-grid/pull/183) [`5f23cfa`](https://github.com/fragiola/data-grid/commit/5f23cfaf552226cfeb0ddb0b782250792466f718) Thanks [@maurodesouza](https://github.com/maurodesouza)! - Fix: a part's `tabindex` written in a template (lower-case) overrides the grid's roving tab stop also once its cell is active, as `tabIndex` does and as in React and Angular; `colspan` and `rowspan` likewise.
- Updated dependencies [[`546c601`](https://github.com/fragiola/data-grid/commit/546c60133d13b6122d105fefdd673f7b7a529775), [`7e5131a`](https://github.com/fragiola/data-grid/commit/7e5131a3db3ecf821782d694fe41efa0e5a1b258), [`437606f`](https://github.com/fragiola/data-grid/commit/437606f91c4e08e483ec864f30a986cf66152b11)]:
  - @fragiola/data-grid@0.1.1

## 0.1.0

### Minor Changes

- [#169](https://github.com/fragiola/data-grid/pull/169) [`f7d8901`](https://github.com/fragiola/data-grid/commit/f7d8901a4d8afebffaa4476f24a1c8e8774cc470) Thanks [@maurodesouza](https://github.com/maurodesouza)! - First release. `@fragiola/data-grid-vue` is the Vue 3.5 adapter: the unstyled `DataGrid.*` primitives (`as` and the `render` slot to swap an element, scoped slots for the collection parts, state as `data-*` and ARIA), `typedDataGrid<TRow, TFeatures>()` for typed templates, the composables, `useLocalRows` for rows in memory, every feature's entry point with its composables, and the whole core re-exported, so a Vue app installs this one package.

### Patch Changes

- Updated dependencies [[`f7d8901`](https://github.com/fragiola/data-grid/commit/f7d8901a4d8afebffaa4476f24a1c8e8774cc470)]:
  - @fragiola/data-grid@0.1.0
