# @fragiola/data-grid

## 0.1.1

### Patch Changes

- [#183](https://github.com/fragiola/data-grid/pull/183) [`546c601`](https://github.com/fragiola/data-grid/commit/546c60133d13b6122d105fefdd673f7b7a529775) Thanks [@maurodesouza](https://github.com/maurodesouza)! - Internal: pinned cells that register in a commit are placed from the scroll position the engine last read, instead of one read of the DOM (a forced layout) per cell. No API change.

- [#183](https://github.com/fragiola/data-grid/pull/183) [`7e5131a`](https://github.com/fragiola/data-grid/commit/7e5131a3db3ecf821782d694fe41efa0e5a1b258) Thanks [@maurodesouza](https://github.com/maurodesouza)! - Fix: a root that unmounts releases what it bound. A model the app kept (through `gridRef`, or `useDataGrid()`) no longer calls the unmounted root's callbacks (`onActivePositionChange`, …) nor rebuilds its engine's view: Vue and Angular destroy the engine; React releases it and rearms it when its effects run again (StrictMode, a hidden Activity). No public API change.

- [#183](https://github.com/fragiola/data-grid/pull/183) [`437606f`](https://github.com/fragiola/data-grid/commit/437606f91c4e08e483ec864f30a986cf66152b11) Thanks [@maurodesouza](https://github.com/maurodesouza)! - Fix: rows changing off screen (`rows.changed`) no longer leave the view stale when a feature's state changed in the same commit (a cell range dropped with its row's key kept being painted).

## 0.1.0

### Minor Changes

- [#169](https://github.com/fragiola/data-grid/pull/169) [`f7d8901`](https://github.com/fragiola/data-grid/commit/f7d8901a4d8afebffaa4476f24a1c8e8774cc470) Thanks [@maurodesouza](https://github.com/maurodesouza)! - First release. `@fragiola/data-grid` is the framework-agnostic core of a headless data grid built for millions of cells: a typed model whose every change is a command, the axis math, windows and scroll scaling that virtualize both axes past the browser's size limit (rows by array or by index, measured row heights), the engine that binds a grid to the DOM, and the opt-in features, each an entry point: sorting, filtering, search, pagination, keyboard navigation, row selection, cell ranges, the clipboard, the fill handle, cell editing, column resizing, reordering, pinning and collapsible groups, row expansion, grouping and reordering, column spans, summary rows, and `/local` for rows in memory. Zero runtime dependencies.
