import type { Axis } from "../axis/axis";
import type { GridFeatures } from "../feature/registry";
import type {
    CellPosition,
    CellRange,
    Column,
    ColumnWidths,
    EditingCell,
    EditorProps,
    GridDirection,
    HeaderCellLayout,
    HeaderLayout,
    RangePaste,
    ReorderSide,
    RowKey,
    RowKeyGetter,
    RowSource,
    SummaryRowCounts,
} from "../model/types";
import type { ScrollAlign } from "../viewport/scroll-target";
import type { AxisWindow, Range } from "../viewport/window";

// The engine's public types: its options, the view a render shows, what `get`, `run` and
// `subscribe` take, the layers it writes and what only an adapter calls.

/** How the engine renders and loads. */
export interface DataGridEngineOptions {
    /** items rendered beyond the view on each side (default 4 rows, 2 columns) */
    overscan?: { rows?: number; columns?: number };
    /** the cap on an axis's physical scroll size (default {@link DEFAULT_MAX_SCROLL_SIZE}) */
    maxScrollSize?: number;
    /** `rows-end-reached` fires when the view's last row is this close to the end (default 10) */
    endReachedThreshold?: number;
    /**
     * cells fill (Epic #88, E4.4), with the fill handle installed (`fillHandle()`, Epic #144): a
     * press on a fill handle drags the range (or the active cell) down or right, the release a
     * `range-fill` event the app applies (the grid writes no data). Default off; a root sets it
     * while it has `onFill`
     */
    fillable?: boolean;
    /**
     * the rows move (Epic #86, E2.3): a press on a row's drag handle drags it, Ctrl/⌘+Shift+↑/↓
     * on a body cell move its row, each drop or key a `row-move` event the app applies (the grid
     * never orders the rows). Refused while the grid is sorted. Default off
     */
    reorderableRows?: boolean;
    /**
     * a grid nested in another one's cell, row or detail keeps a tab stop of its own, as a grid on
     * its own does (Epic #89, E5.2). Default off: its tab stops are in the page's tab order only
     * while the outer grid's active cell (or row) holds it, or focus is inside it
     */
    ownTabStop?: boolean;
}

/** A header row a render shows: its index (-depth … -1) and its cells in the column window. */
export interface HeaderRowView<TRow = unknown, TNode = unknown> {
    readonly rowIndex: number;
    /**
     * the cells starting in this row that intersect the rendered columns (a group cut by the
     * window included), plus the one holding the active column
     */
    readonly cells: readonly HeaderCellLayout<TRow, TNode>[];
}

/**
 * A body row's cells where columns span (Epic #85, E1.2): the columns its cells start at, in
 * order, and how many columns each one spanning more than one covers.
 */
export interface RowSpans {
    /** the view's `columns` less the ones a span covers, with a span reaching into them */
    readonly columns: readonly number[];
    /** by first column, the spans over 1 */
    readonly spans: ReadonlyMap<number, number>;
}

/**
 * Everything a render of the grid needs. A new object only when what is rendered changes: the
 * rendered ranges, the sizes, the data, the columns or the active cell; scrolling inside the
 * overscan keeps the same view, so nothing renders.
 */
export interface GridView<TRow = unknown, TNode = unknown> {
    /** the body rows to render, in order: the rendered range, plus the active row */
    readonly rows: readonly number[];
    /**
     * the columns to render, in order: the rendered range, plus the active column (a row whose
     * cells span columns renders `rowColumns`)
     */
    readonly columns: readonly number[];
    /**
     * the rendered rows whose cells span columns (E1.2), by row index: render `rowColumns` of a
     * row, each cell `cellSpan` columns wide. `null` when none does
     */
    readonly rowSpans: ReadonlyMap<number, RowSpans> | null;
    /** the rendered rows' range (the overscan window), without the active row */
    readonly renderedRows: Range;
    /** the rendered columns' range (the overscan window), without the active column */
    readonly renderedColumns: Range;
    /** the virtual offset the body layer lays its rows out from */
    readonly rowBase: number;
    /** the virtual offset the layers lay their cells out from */
    readonly columnBase: number;
    /** the sizer's physical width */
    readonly width: number;
    /** the body's physical height (the sizer is `headerHeight + height`) */
    readonly height: number;
    /** the header's height: its rows times `headerRowHeight` */
    readonly headerHeight: number;
    /** a header row's height */
    readonly headerRowHeight: number;
    /**
     * the viewport's visible width (what an empty grid's placeholder spans); a resize alone
     * publishes a new view only while the grid has no rows
     */
    readonly viewportWidth: number;
    /**
     * the visible body's height, below the header and the top summary rows, above the bottom
     * ones (what an empty grid's placeholder fills); as above
     */
    readonly viewportBodyHeight: number;
    /** the header rows: the header's depth, 0 without a header */
    readonly headerRowCount: number;
    /**
     * how many summary rows the grid has at the top (under the header) and at the bottom (at the
     * view's bottom edge, Epic #86, E2.1): always rendered, outside the row window
     */
    readonly summaryRows: SummaryRowCounts;
    /** a summary row's height */
    readonly summaryRowHeight: number;
    /** moves when `summary-rows.changed` says their figures changed: draw their cells again */
    readonly summaryRevision: number;
    /** the header rows to render, the top one first (none without a header) */
    readonly headerRows: readonly HeaderRowView<TRow, TNode>[];
    /** the header's layout, for the whole grid */
    readonly header: HeaderLayout<TRow, TNode>;
    readonly rowCount: number;
    readonly columnCount: number;
    /** the rows' sizes and offsets: an expanded row's size holds its detail (`extraSizeOf`) */
    readonly rowAxis: Axis;
    readonly columnAxis: Axis;
    readonly columnDefs: readonly Column<TRow, TNode>[];
    readonly source: RowSource<TRow>;
    readonly active: CellPosition | null;
    /**
     * moves when `rows.changed` names rows this view renders (the rendered rows or the active
     * row): their data is new, read it again
     */
    readonly rowsRevision: number;
    /**
     * whether an installed feature keeps the rows in an order of the app's (sorted: Epic #141's
     * `rowsOrdered`): then rows do not move
     */
    readonly rowsOrdered: boolean;
    /**
     * the grid's installed features, composed (its model's): what the parts ask them. The state
     * keys a feature lists in its `view` are on the view too, by their names
     * @internal
     */
    readonly features: GridFeatures;
    /** how many columns are pinned at the start (always rendered, in `columns` first) */
    readonly pinnedColumnCount: number;
    /** their width: the column window covers the view after it */
    readonly pinnedWidth: number;
    /** how many columns are pinned at the end (always rendered, in `columns` last) */
    readonly pinnedEndColumnCount: number;
    /** their width: the column window covers the view before it */
    readonly pinnedEndWidth: number;
    /**
     * the grid's direction in effect, the model's else its viewport's (the page's): in `"rtl"`,
     * every offset counts from the right edge (an adapter places by `right` where it places by
     * `left` otherwise)
     */
    readonly direction: GridDirection;
    /**
     * the direction the model is given (`direction.set`, a root's prop), `undefined` for the
     * page's: what an adapter renders as the viewport's `dir` (the engine writes none), so
     * markup rendered before the grid attaches, or on a server, carries it
     */
    readonly givenDirection: GridDirection | undefined;
    /**
     * the loaded rows are as tall as their content (`rowHeight: "auto"`, Epic #86, E2.2): an
     * adapter renders them without a height, their cells setting it (`measuredRow`), and
     * registers them as the engine's `row` elements, which it measures; a row not loaded keeps
     * its place's height, the estimate
     */
    readonly measuredRows: boolean;
    /**
     * the details are as tall as their content (`detailHeight: "auto"`): an adapter renders them
     * without a height, and the engine measures its `detail` elements
     */
    readonly measuredDetails: boolean;
    /** the indexes of the rows shown expanded, ascending (loaded, their key expanded) */
    readonly expandedRows: readonly number[];
    /** a row's key: `rowKey`, else its index */
    readonly rowKey: RowKeyGetter<TRow> | undefined;
    /**
     * the cell whose controls have the keys (Enter or F2 on it, a click on one of them; Escape
     * leaves), at its element's position (a header cell's top row and first column); `null` in
     * navigation
     */
    readonly interaction: CellPosition | null;
    /**
     * whether the grid's tab stop (its active cell, else the grid) is in the page's tab order: a
     * grid on its own always; one nested in another grid only while the outer grid's active cell
     * (or row, for a detail) holds it, or focus is inside it (Epic #89, E5.2; `ownTabStop`)
     */
    readonly tabbable: boolean;
    /**
     * whether an empty state is mounted (`Empty`, registered as the engine's `empty` element):
     * its row counts in ARIA while the grid has no rows (Epic #89, E5.3)
     */
    readonly emptyShown: boolean;
    /**
     * the body row a feature keeps rendered out of the rendered rows (Epic #151: the row a drag
     * is moving, its handle holding the pointer), or `null`
     */
    readonly heldRow: number | null;
}

/** A column (or a group) a person is resizing with the pointer, and its width on screen. */
export interface ColumnResize {
    /** the column's or the group's key: its resizer's `data-grid-column-resizer` */
    readonly columnKey: string;
    readonly width: number;
}

/**
 * A column (or a group) a person is dragging by its header cell, and where a drop would move it:
 * before or after a sibling (the app draws the indicator there), or, while a drop would leave it
 * where it is, nowhere (`targetKey` and `side` both `null`).
 */
export type ColumnReorder = {
    /** the dragged column's or group's key */
    readonly columnKey: string;
} & (
    | {
          /** the sibling it would land beside, of the ones it may move among */
          readonly targetKey: string;
          readonly side: ReorderSide;
      }
    | { readonly targetKey: null; readonly side: null }
);

/**
 * A row a person is dragging by its handle (Epic #86, E2.3), and where a drop would move it:
 * before or after the row at `targetIndex` (the app draws the indicator there), or, while a drop
 * would move nothing (it would land where it is, on a row not loaded, the grid sorted), nowhere
 * (`targetIndex` and `side` both `null`).
 */
export type RowReorder = {
    /** the dragged row's index */
    readonly rowIndex: number;
    /** its key: `rowKey`, else its index */
    readonly rowKey: RowKey;
} & (
    | {
          /** the row it would land beside */
          readonly targetIndex: number;
          readonly side: ReorderSide;
      }
    | { readonly targetIndex: null; readonly side: null }
);

/**
 * A move of a row (`row-move`, E2.3), which the app applies to its rows: the grid never orders
 * them. `toIndex` is the index the row takes once moved: its rows without it, it inserted there
 * (`moveRow` in `@fragiola/data-grid/local` applies it to an array).
 */
export interface RowMove {
    /** the row's index before the move */
    readonly fromIndex: number;
    /** its index once moved */
    readonly toIndex: number;
    /** its key: `rowKey`, else its index */
    readonly rowKey: RowKey;
}

/**
 * An edit's draft (Epic #88, E4.3): what its editor shows (`value`, the cell's value until the
 * editor changes it) and the value it started from (the value a commit last told). The engine's:
 * an editor reads it, `change-edit` replaces it, `commit-edit` tells it. The cell is the model's
 * `editingCell` (editing's, `editing()`).
 */
export interface EditDraft {
    readonly value: unknown;
    readonly initialValue: unknown;
    /** what marks an element outside the cell as this edit's editor (the same for the edit) */
    readonly editorProps: EditorProps;
}

/**
 * An edit committed (E4.3): the cell, its column's key and the value, which the app writes into
 * its row (`onCellEdit`): the grid writes no data. Told only when the value changed.
 */
export interface CellEdit {
    readonly rowIndex: number;
    readonly columnIndex: number;
    readonly columnKey: string;
    readonly value: unknown;
}

/**
 * A fill a handle's drag is making (Epic #88, E4.4): the cells it fills from (`source`, the range
 * or the active cell, its first cell `anchor`, its last `focus`) and the cells it would fill
 * (`target`, below the source or to its end, never including it), `null` while the pointer is
 * over the source or above it, or before its start.
 */
export interface FillDrag {
    readonly source: CellRange;
    readonly target: CellRange | null;
}

/**
 * A fill (E4.4): the cells it fills from and the cells to fill (below the source, as wide; or to
 * its end, as tall), each with its first cell as `anchor` and its last as `focus`. The app writes
 * the values (`repeatedFill` in `@fragiola/data-grid/fill` repeats the source's).
 */
export interface RangeFill {
    readonly source: CellRange;
    readonly target: CellRange;
}

/** What `engine.get` reads. */
export interface EngineQueryMap {
    "row-window": AxisWindow;
    "column-window": AxisWindow;
    /** the virtual scroll offsets */
    "scroll-position": { readonly top: number; readonly left: number };
    /** the viewport's size, and the body's (below the header) */
    "viewport-size": {
        readonly width: number;
        readonly height: number;
        readonly bodyHeight: number;
    };
    /** whether an axis is scaled (its virtual size passes the cap) */
    "scroll-scaled": { readonly rows: boolean; readonly columns: boolean };
    /** the cell whose controls have the keys, or `null` (see `GridView.interaction`) */
    interaction: CellPosition | null;
    /**
     * the column a drag is resizing, or `null` (`columnResize()`'s, Epic #148: `undefined`
     * without it; its view's `columnResize`)
     */
    "column-resize": ColumnResize | null | undefined;
    /**
     * the column or group a drag is moving, or `null` (`columnReorder()`'s, Epic #148:
     * `undefined` without it; its view's `columnReorder`)
     */
    "column-reorder": ColumnReorder | null | undefined;
    /**
     * the row a drag is moving, or `null` (`rowReorder()`'s, Epic #151: `undefined` without it;
     * its view's `rowReorder`)
     */
    "row-reorder": RowReorder | null | undefined;
    /**
     * the widths the engine gives columns without an override, by key (Epic #80, A6): an
     * `autoSize` column's automatic width and the flex columns' shares of the view. Never
     * reported to the model: a reset gives a column its one back
     */
    "column-auto-widths": ColumnWidths;
    /**
     * the edit's draft (Epic #88), or `null` while no cell is edited: editing's (`editing()`),
     * `undefined` without it
     */
    "edit-draft": EditDraft | null | undefined;
    /**
     * the fill a handle's drag is making (Epic #88, E4.4), or `null`: the fill handle's
     * (`fillHandle()`), `undefined` without it
     */
    fill: FillDrag | null | undefined;
}

export type EngineQueryKey = keyof EngineQueryMap;

/** The `engine.get` keys a feature answers (`FeatureEngine.queries`), not the engine itself. */
export type FeatureQueryKey =
    | "fill"
    | "edit-draft"
    | "column-resize"
    | "column-reorder"
    | "row-reorder";

/** What `engine.run` does: screen actions (no dot: they are not model commands). */
export interface EngineActionMap {
    /** scrolls a cell into view (either index alone scrolls that axis only) */
    "scroll-to-cell": {
        readonly rowIndex?: number | undefined;
        readonly columnIndex?: number | undefined;
        readonly align?: ScrollAlign | undefined;
    };
    /** scrolls to virtual offsets */
    "scroll-to": {
        readonly top?: number | undefined;
        readonly left?: number | undefined;
    };
    /**
     * makes a cell active and hands the keys to its controls, focusing the first one (as Enter
     * or F2 on it does); a cell without controls stays in navigation
     */
    "interact-cell": CellPosition;
    /** gives the keys back to the grid and focuses the cell (as Escape does) */
    "leave-cell": Record<string, never>;
    /**
     * fits columns to their content (A3, A4): each resizable column of each key (a column, or a
     * group's columns), or without keys every resizable column, gets the widest of its rendered
     * header cell and loaded body cells, within its limits, in one `column-widths.set`. A column
     * not rendered is not measured. `columnResize()`'s (Epic #148): nothing without it
     */
    "fit-columns": { readonly columnKeys?: readonly string[] | undefined };
    /**
     * makes a cell active and edits it (Epic #88, E4.3: `editing-cell.set`), its editor taking
     * focus once rendered; refused for a cell that cannot be edited. This one and the three
     * below are editing's (`editing()`): without it, they do nothing
     */
    "edit-cell": EditingCell;
    /** replaces the edit's draft (an editor's `onChange`) */
    "change-edit": { readonly value: unknown };
    /**
     * ends the edit, telling its draft (`value`, when given, replaces it first) as a `cell-edit`
     * when it changed; the cell keeps focus
     */
    "commit-edit": { readonly value?: unknown };
    /** ends the edit telling nothing, the cell keeping focus (as Escape does) */
    "cancel-edit": Record<string, never>;
}

export type EngineActionKey = keyof EngineActionMap;

/** The `engine.run` actions a feature does (`FeatureEngine.actions`), not the engine itself. */
export type FeatureActionKey =
    | "edit-cell"
    | "change-edit"
    | "commit-edit"
    | "cancel-edit"
    | "fit-columns";

/** What `engine.subscribe` listens to. */
export interface EngineEventMap {
    /** the row window changed (visible or rendered) */
    "row-window": AxisWindow;
    /** the column window changed (visible or rendered) */
    "column-window": AxisWindow;
    /** the view's last row came within the threshold of the end: once per row count */
    "rows-end-reached": { readonly rowCount: number };
    /** a cell's controls got the keys (the cell), or gave them back (`null`) */
    interaction: CellPosition | null;
    /** a drag started resizing a column, resized it (its width on screen), or ended (`null`) */
    "column-resize": ColumnResize | null;
    /** a drag started moving a column or a group, changed its target, or ended (`null`) */
    "column-reorder": ColumnReorder | null;
    /** a drag started moving a row, changed its target, or ended (`null`) */
    "row-reorder": RowReorder | null;
    /**
     * a row was dropped elsewhere, or moved by the keys (Ctrl/⌘+Shift+↑/↓): the app moves it in
     * its rows; the active cell, in that row, follows it there
     */
    "row-move": RowMove;
    /** the automatic widths or the flex shares changed (see `column-auto-widths`) */
    "column-auto-widths": ColumnWidths;
    /** the edit's draft changed: an edit started, its editor changed it, or it ended (`null`) */
    "edit-draft": EditDraft | null;
    /** an edit was committed with a new value (Epic #88, E4.3): the app writes it */
    "cell-edit": CellEdit;
    /** a fill's drag started, changed its target, or ended (`null`) (E4.4) */
    fill: FillDrag | null;
    /** a fill handle was dropped past its source (E4.4): the app fills the target */
    "range-fill": RangeFill;
    /**
     * values were pasted into the grid (Epic #88, E4.2: Ctrl/⌘+V on one of its cells, cells
     * selectable): the range they land in and the values, parsed from the clipboard's text (TSV).
     * The app writes them into its rows: the grid writes nothing
     */
    "range-paste": RangePaste;
}

export type EngineEventKey = keyof EngineEventMap;

/**
 * The elements whose geometry the engine writes: the layers (their `transform`; the header layer's
 * elements are its rows, and the summary rows', Epic #86: moved with the columns only), and the cells of
 * pinned columns (`pinned`: `position: sticky` in their row's flow, whose inline start inset,
 * `left` or in RTL `right`, the engine writes so the browser's scrolling keeps them at the view's
 * start or end; their `data-column-index` says which column they are, a header cell's first),
 * expanded rows' details (`detail`: sticky the same way, at the view's start: as a column at
 * offset 0 would be), and group labels (`label`, Epic #85, E1.3: sticky the same way inside their
 * header cell, at the start of the columns that scroll, which the cell's box keeps them within;
 * their `data-grid-group-label` names the header cell's key), and the loaded body rows of a grid
 * whose rows are measured (`row`, Epic #86, E2.2: `GridView.measuredRows`; their
 * `data-row-index` says which), whose heights, and the `detail` elements' while details or rows
 * are measured, the engine reads (`ResizeObserver`) and writes nothing to.
 */
export type EngineLayer =
    | "grid"
    | "header"
    | "body"
    | "pinned"
    | "detail"
    | "label"
    | "row"
    | "empty";

/** What only an adapter calls. An app never touches it. */
export interface EngineAdapter<TRow = unknown, TNode = unknown> {
    /**
     * Whether the engine follows the model's changes. A root released (unmounted, or hidden with
     * its state kept) stops it: its view stays as it is. Following again catches up with what
     * changed meanwhile, as one change.
     */
    follow(following: boolean): void;
    /** binds the engine to the scroll container; returns the unbinding (idempotent) */
    attach(viewport: HTMLElement): () => void;
    /** registers a layer's element (the header layer has one per header row); returns the unregistration */
    registerLayer(layer: EngineLayer, element: HTMLElement): () => void;
    /** the view to render */
    getView(): GridView<TRow, TNode>;
    /** listens to view changes (for `useSyncExternalStore`) */
    subscribe(listener: () => void): () => void;
    /**
     * Tells the engine a view is on screen (from a layout effect): it writes the layers' offsets
     * for that view's bases, applies the scroll it was waiting to apply and moves focus.
     */
    commit(view: GridView<TRow, TNode>): void;
    /**
     * Handles a key pressed in the grid. Returns whether it did (and then prevented the default).
     * An adapter calls it after the consumer's own handlers, so they can cancel a key
     * (`preventDefault`) or replace it.
     */
    keydown(event: KeyboardEvent): boolean;
    /**
     * Handles a click in the grid: on a sortable column's header cell, it toggles the sort
     * (Ctrl/⌘ adds the column); the click ending a press on a column resizer is the resizer's,
     * and a double click there fits its column to its content (`fit-columns`); the click ending a header cell's drag
     * is the drag's; one on a row group's toggle (Epic #87) toggles its row's group. Returns whether the click was the
     * grid's: a toggle ran, even when a middleware or a controlled parent declined it. Like `keydown`, an adapter calls it
     * after the consumer's own handlers, so `preventDefault` cancels it.
     */
    click(event: MouseEvent): boolean;
    /**
     * Handles a press in the grid: a primary press on one of its column resizers starts a drag
     * (and is prevented: no focus, no text selection); one on a reorderable header cell (not on a
     * control inside it) drags the cell once it moves past a click's slop (and is not prevented:
     * a click still focuses and sorts), and so does one on a row's drag handle while rows move
     * (`reorderableRows`). Returns whether it did one. Like `click`, an adapter
     * calls it after the consumer's own handlers, so `preventDefault` cancels it.
     */
    pointerdown(event: PointerEvent): boolean;
    /**
     * Handles a copy in the grid (Epic #88, E4.2), cells selectable: on one of its cells itself
     * (not a field inside it), the selected range, else the active body cell, goes to the
     * clipboard as TSV (`event.clipboardData`, the page's own copy event: no permission asked),
     * and the event is prevented. Returns whether it did. Like `keydown`, an adapter calls it
     * after the consumer's own handlers (`onCopy`), so `preventDefault` cancels it.
     */
    copy(event: ClipboardEvent): boolean;
    /**
     * Handles a paste in the grid (E4.2), cells selectable: on one of its cells itself, the
     * clipboard's text (TSV) is parsed and told as a `range-paste` event, landing at the selected
     * range's first cell (else the active body cell), and the event is prevented. Returns whether
     * it did. Called after the consumer's own handlers (`onPaste`), like `copy`.
     */
    paste(event: ClipboardEvent): boolean;
    /** changes the options */
    setOptions(options: DataGridEngineOptions): void;
}

/** One grid on screen. */
export interface DataGridEngine<TRow = unknown, TNode = unknown> {
    get<K extends EngineQueryKey>(key: K): EngineQueryMap[K];
    run<K extends EngineActionKey>(
        action: K,
        payload: EngineActionMap[K],
    ): void;
    subscribe<K extends EngineEventKey>(
        event: K,
        listener: (value: EngineEventMap[K]) => void,
    ): () => void;
    /** stops listening to the model; the adapter detaches the viewport itself */
    destroy(): void;
    readonly adapter: EngineAdapter<TRow, TNode>;
}
