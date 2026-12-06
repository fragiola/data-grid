# @fragiola/data-grid-angular

## 0.1.1

### Patch Changes

- [#183](https://github.com/fragiola/data-grid/pull/183) [`3a52633`](https://github.com/fragiola/data-grid/commit/3a52633e8e57326c575dedd75b4bb47cc5368392) Thanks [@maurodesouza](https://github.com/maurodesouza)! - Internal: a cell's renderer (`renderCell`) runs once per view that changes its cell, not twice. No API change.

- [#183](https://github.com/fragiola/data-grid/pull/183) [`8160cda`](https://github.com/fragiola/data-grid/commit/8160cda972813e838aad70754925f4c9e838946d) Thanks [@maurodesouza](https://github.com/maurodesouza)! - The tarball ships `LICENSE` and `README.md` once (they were also copied into `dist/`). Internal: unused members of a private helper removed. No API change.

- [#183](https://github.com/fragiola/data-grid/pull/183) [`7e5131a`](https://github.com/fragiola/data-grid/commit/7e5131a3db3ecf821782d694fe41efa0e5a1b258) Thanks [@maurodesouza](https://github.com/maurodesouza)! - Fix: a root that unmounts releases what it bound. A model the app kept (through `gridRef`, or `useDataGrid()`) no longer calls the unmounted root's callbacks (`onActivePositionChange`, …) nor rebuilds its engine's view: Vue and Angular destroy the engine; React releases it and rearms it when its effects run again (StrictMode, a hidden Activity). No public API change.
- Updated dependencies [[`546c601`](https://github.com/fragiola/data-grid/commit/546c60133d13b6122d105fefdd673f7b7a529775), [`7e5131a`](https://github.com/fragiola/data-grid/commit/7e5131a3db3ecf821782d694fe41efa0e5a1b258), [`437606f`](https://github.com/fragiola/data-grid/commit/437606f91c4e08e483ec864f30a986cf66152b11)]:
  - @fragiola/data-grid@0.1.1

## 0.1.0

### Minor Changes

- [#169](https://github.com/fragiola/data-grid/pull/169) [`f7d8901`](https://github.com/fragiola/data-grid/commit/f7d8901a4d8afebffaa4476f24a1c8e8774cc470) Thanks [@maurodesouza](https://github.com/maurodesouza)! - First release. `@fragiola/data-grid-angular` is the Angular 22 adapter: standalone, signal-based, zoneless attribute directives on your own elements (`DATA_GRID`: `dataGridRoot`, `dataGridGrid`, `dataGridRow`, `dataGridCell`, …), the injection functions, `injectLocalRows` for rows in memory, every feature as a secondary entry point with a root directive for its inputs, and the whole core re-exported, so an Angular app installs this one package. Built by ng-packagr (Angular Package Format, partial compilation, ESM only).

### Patch Changes

- Updated dependencies [[`f7d8901`](https://github.com/fragiola/data-grid/commit/f7d8901a4d8afebffaa4476f24a1c8e8774cc470)]:
  - @fragiola/data-grid@0.1.0
