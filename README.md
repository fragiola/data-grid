<div align="center" id="top">
  <img src=".github/assets/cover.png" width="900" alt="Data Grid" />

  <a href="https://fragiola.com/data-grid/examples">Demo</a> &#xa0; | &#xa0; <a href="https://fragiola.com/data-grid/docs/getting-started/introduction">Docs</a> &#xa0; | &#xa0; <a href="https://www.npmjs.com/package/@fragiola/data-grid">npm</a>
</div>

<div align="center">
  <h1>Data Grid</h1>
  <h3>A data grid for millions of cells in React, Vue and Angular: all the behaviour, none of the CSS.</h3>
</div>

<p align="center">
  <a href="https://github.com/fragiola/data-grid/fork" target="_blank">
    <img src="https://img.shields.io/github/forks/fragiola/data-grid?" alt="Badge showing the total of project forks"/>
  </a>

  <a href="https://github.com/fragiola/data-grid/stargazers" target="_blank">
    <img src="https://img.shields.io/github/stars/fragiola/data-grid?" alt="Badge showing the total of project stars"/>
  </a>

  <a href="https://github.com/fragiola/data-grid/commits/main" target="_blank">
    <img src="https://img.shields.io/github/commit-activity/m/fragiola/data-grid?" alt="Badge showing average commit frequency per month"/>
  </a>

  <a href="https://github.com/fragiola/data-grid/commits/main" target="_blank">
    <img src="https://img.shields.io/github/last-commit/fragiola/data-grid?" alt="Badge showing when the last commit was made"/>
  </a>

  <a href="https://github.com/fragiola/data-grid/issues" target="_blank">
    <img src="https://img.shields.io/github/issues/fragiola/data-grid?" alt="Badge showing the total of project issues"/>
  </a>

  <a href="https://github.com/fragiola/data-grid/pulls" target="_blank">
    <img src="https://img.shields.io/github/issues-pr/fragiola/data-grid?" alt="Badge showing the total of project pull-requests"/>
  </a>

  <a href="https://www.npmjs.com/package/@fragiola/data-grid" target="_blank">
    <img src="https://img.shields.io/npm/v/@fragiola/data-grid?color=cb3837" alt="Badge showing the published package version"/>
  </a>

  <a href="https://www.npmjs.com/package/@fragiola/data-grid" target="_blank">
    <img src="https://img.shields.io/npm/dm/@fragiola/data-grid?color=cb3837" alt="Badge showing the package downloads per month"/>
  </a>
</p>

<p align="center">
  <a href="#dart-about">About</a> &#xa0; | &#xa0;
  <a href="#sparkles-features">Features</a> &#xa0; | &#xa0;
  <a href="#package-packages">Packages</a> &#xa0; | &#xa0;
  <a href="#inbox_tray-installation">Installation</a> &#xa0; | &#xa0;
  <a href="#wrench-usage">Usage</a> &#xa0; | &#xa0;
  <a href="https://fragiola.com/data-grid/docs/getting-started/introduction">Docs</a> &#xa0; | &#xa0;
  <a href="#hammer_and_wrench-development">Development</a> &#xa0; | &#xa0;
  <a href="#memo-license">License</a>
</p>

## :dart: About ##

Trading desks, CRMs, admin panels and log viewers all need a grid that stays fast with a lot of data that never sits still. **Most data grids either choke on millions of cells or ship their own markup and CSS, and fighting their styles costs more than the grid itself.** 😩

**Data Grid is a headless data grid for millions of cells.** It ships the behaviour, the accessibility and composable primitives for React, Vue and Angular, and no CSS, icons or text. You bring the styling, and the structure: the same primitives render a real `<table>` or `<div>`s. The state is exposed as `data-*` attributes and ARIA, so Tailwind, plain CSS, CSS modules or CSS-in-JS all work. 🎨

**Both axes are virtualized, and the scroll space represents the whole dataset from the start**, even past the browser's maximum element size. The grid tells you which rows and columns are in view, so you can load exactly that window. Columns are plain objects, rows an array or a getter, and every change is a command you can veto or rewrite. ⚡

&#xa0;

https://github.com/user-attachments/assets/810dc20c-59a8-4849-b1ce-af799c7e4cde

## :sparkles: Features ##

- :zap: **Millions of cells**: rows and columns are virtualized, and scroll scaling keeps even a billion cells reachable past the browser's size limit.

- :telescope: **Windows**: the grid reports the rows and columns in view, so you load exactly that range from your server.

- :wheelchair: **Keyboard and ARIA**: an active cell, the APG grid keys, a roving tab stop, ARIA totals and right-to-left layouts, every key replaceable.

- :bricks: **A table or divs**: the same primitives render a real `<table>` or `<div>`s through `render`, with the same behaviour.

- :jigsaw: **Opt-in features**: sorting, filtering, search, pagination, row selection, cell ranges, the clipboard and the fill handle, each an entry point that only ships when imported.

- :pencil2: **Cell editing**: editors you write, started and ended by the keys and the pointer, every committed value handed to you.

- :straight_ruler: **Column features**: resizing, reordering, pinning, spans and collapsible column groups.

- :deciduous_tree: **Row features**: grouping, tree data, master-detail, reordering, summary rows and measured row heights.

- :control_knobs: **A typed model**: one generic for your row type, and every change a command you can veto or rewrite.

- :feather: **Light core**: framework-agnostic, with zero runtime dependencies.

## :package: Packages ##

| Package | Description | Version |
| --- | --- | --- |
| [`@fragiola/data-grid`](packages/core) | Framework-agnostic core: typed model and commands, axis math, windows, scroll scaling, cell navigation, the engine and the opt-in features. | <img src="https://img.shields.io/npm/v/@fragiola/data-grid?color=cb3837" alt="@fragiola/data-grid version"/> |
| [`@fragiola/data-grid-react`](packages/react) | Composable React 19 primitives over the core, with the core re-exported. | <img src="https://img.shields.io/npm/v/@fragiola/data-grid-react?color=cb3837" alt="@fragiola/data-grid-react version"/> |
| [`@fragiola/data-grid-vue`](packages/vue) | Composable Vue 3.5 primitives over the core, with the core re-exported. | <img src="https://img.shields.io/npm/v/@fragiola/data-grid-vue?color=cb3837" alt="@fragiola/data-grid-vue version"/> |
| [`@fragiola/data-grid-angular`](packages/angular) | Standalone Angular 22 directives over the core, with the core re-exported. | <img src="https://img.shields.io/npm/v/@fragiola/data-grid-angular?color=cb3837" alt="@fragiola/data-grid-angular version"/> |

## :inbox_tray: Installation ##

An app installs one package, the one for its framework: it brings the whole core with it.

```bash
# React
$ pnpm add @fragiola/data-grid-react

# Vue
$ pnpm add @fragiola/data-grid-vue

# Angular
$ pnpm add @fragiola/data-grid-angular
```

* Peer dependencies: `react` and `react-dom` ^19, `vue` ^3.5, or `@angular/core` ^22 (standalone, zoneless directives);
* Every package is ESM only, and there is no stylesheet to import;
* The Vue and Angular packages render in the browser only: server rendering is not supported yet;
* Give the root a height: it is the scroll container ([Sizing the grid](https://fragiola.com/data-grid/docs/getting-started/sizing)).

Features (`/navigation`, `/sorting`, `/editing`, `/local`, ...) are entry points of the same package: what an app never imports is not in its bundle.

## :wrench: Usage ##

Columns are plain objects typed by your row, rows are an array. With no children, the header renders a cell per column and the body a row per row.

```tsx
import { type Column, DataGrid } from "@fragiola/data-grid-react";
import { navigation } from "@fragiola/data-grid-react/navigation";

interface Person {
  id: number;
  name: string;
  email: string;
  salary: number;
}

const columns: Column<Person>[] = [
  { key: "id", name: "#", width: 64 },
  { key: "name", name: "Name", width: 180 },
  { key: "email", name: "Email", width: 260 },
  {
    key: "salary",
    name: "Salary",
    width: 120,
    renderCell: ({ row }) => `$${row.salary.toLocaleString()}`,
  },
];

// The keys, the active cell and one tab stop: a feature the grid installs.
const features = [navigation()];

export function PeopleGrid({ people }: { people: Person[] }) {
  return (
    <DataGrid.Root
      features={features}
      columns={columns}
      rows={people}
      rowKey={(row) => row.id}
      style={{ height: 400 }}
    >
      <DataGrid.Grid aria-label="People">
        <DataGrid.Header />
        <DataGrid.Body />
      </DataGrid.Grid>
    </DataGrid.Root>
  );
}
```

The same grid in Vue and Angular, the styling guides and the full API are in the [documentation](https://fragiola.com/data-grid/docs/getting-started/introduction). Every example runs live on [fragiola.com](https://fragiola.com/data-grid/examples).

## :hammer_and_wrench: Development ##

Requires [Node](https://nodejs.org) 24 or newer and [pnpm](https://pnpm.io) 11.

```bash
# Clone this project
$ git clone https://github.com/fragiola/data-grid

# Access
$ cd data-grid

# Install dependencies
$ pnpm install

# Playground on http://localhost:5173: every example live
$ pnpm dev

# Lint + format, and the source layout
$ pnpm check
$ pnpm typecheck

# Unit and component tests
$ pnpm test

# Build every package
$ pnpm build

# The packed packages: publint, attw and a smoke app per adapter
$ pnpm check:package

# End-to-end tests (Playwright)
$ pnpm e2e
```

Contributors and agents: read [AGENTS.md](AGENTS.md) first.

## :memo: License ##

This project is licensed under the MIT License. For more details, please refer to the [LICENSE](LICENSE) file.

[React Data Grid](https://github.com/adazzle/react-data-grid) and [TanStack Table](https://github.com/TanStack/table) (MIT) are study references for this project; the notice of the one file derived from React Data Grid is in the same [LICENSE](LICENSE) file.


Made with :heart: by <a href="https://github.com/fragiola" target="_blank">Fragiola</a>

&#xa0;

<a href="#top">Back to top</a>
