import {
    computed,
    Directive,
    forwardRef,
    input,
    type Signal,
} from "@angular/core";
import {
    type CellState,
    cellContent,
    cellEditOf,
    cellPartOf,
} from "@fragiola/data-grid";
import { type CellInfo, DATA_GRID_CELL, injectGrid } from "../context";
import { cellBinding } from "../utils/cell-binding";
import type { DataGridNode } from "../utils/content";
import { beforeInputs, bindPart, injectHost } from "../utils/helpers";

/**
 * A body cell (`role="gridcell"`), positioned in its row: `<div [dataGridCell]="cell">`, or a
 * `<td>`, which then gets `colspan` when it spans columns. The active cell is the grid's tab stop
 * (`tabindex` 0, `data-active`); the others take focus on click. Its content is the app's:
 * `<ng-container *dataGridCellContent />` renders the default one (its column's `renderCell`, its
 * value as text, or, edited, its column's `renderEditCell`).
 */
@Directive({
    selector: "[dataGridCell]",
    exportAs: "dataGridCell",
    providers: [
        {
            provide: DATA_GRID_CELL,
            useExisting: forwardRef(() => DataGridCell),
        },
    ],
})
// It provides `DATA_GRID_CELL` as a `CellContext`, but does not declare `implements CellContext`: the members
// that make it one are `@internal`, stripped from the published declarations, which would then
// declare a class missing them (an error for an app that type-checks its libraries).
// tests/contexts.test.ts checks it is one.
export class DataGridCell<TRow = unknown> {
    /** the cell, as `[dataGridCells]` hands it */
    readonly dataGridCell = input.required<CellInfo<TRow>>();

    private readonly grid = injectGrid("[dataGridCell]");
    private readonly host = injectHost();
    private readonly part = computed(() =>
        cellPartOf(this.grid.view(), this.dataGridCell() as CellInfo),
    );

    /** whether it is edited: the same from view to view, so its content is not made again */
    private readonly editing = computed(() => this.part().state.editing);

    /** the cell's state (`#cell="dataGridCell"`, then `cell.state().active`) (`undefined` on the first pass of a binding on its own element, before its input is set) */
    readonly state: Signal<CellState | undefined> = computed(() =>
        beforeInputs(undefined, () => this.part().state),
    );

    /** @internal */
    readonly bodyCell: Signal<CellInfo | null> = computed(
        () => this.dataGridCell() as CellInfo,
    );

    /**
     * @internal the default content: edited (`editing()` installed, Epic #146), its column's
     * editor, given the draft
     */
    readonly content: Signal<DataGridNode> = computed(() => {
        const cell = this.dataGridCell() as CellInfo;
        const { column } = cell;
        if (this.editing() && column.renderEditCell) {
            const props = cellEditOf(
                this.grid.view(),
                cell,
                this.grid.draft(),
                this.grid.engine,
            );
            return props ? column.renderEditCell(props) : null;
        }
        // a group row's renderer or value, a loaded row's (the core's rule)
        return cellContent(cell);
    });

    constructor() {
        bindPart(
            () => this.grid.engine,
            this.host,
            () => {
                const own = this.part();
                return cellBinding(
                    this.host,
                    own,
                    own.columnSpan,
                    own.measured,
                );
            },
        );
    }
}
