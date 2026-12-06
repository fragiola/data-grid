import type { DataGridModel } from "../model/model";
import { veto } from "../model/result";
import type { DataGridState } from "../model/types";

// A piece of the model's state a root prop can control (D3): the expanded rows, and the features'
// (the column widths and order, the active position, the selection, the sort). One way for all of them:
// controlled, a change is asked for (`on…Change`) and applied only when the prop follows;
// uncontrolled, the grid applies it and tells.
//
// One piece can move another: an order moves the active cell with its column. Uncontrolled, the
// moved piece is told at once. Controlled, the moved value stands (its prop, unchanged, never
// pulls it back to a stale place) and the parent is told it once: when the root settles, moved
// by another piece's prop (as when the data props move it), or at once, moved by another
// piece's own commit (an uncontrolled order's drop); a prop that changes wins again.

export interface ControlledState<TRow, TNode, V> {
    /** the commands that change it: their names start with this */
    readonly prefix: string;
    /** the prop: `undefined` when uncontrolled */
    readonly prop: () => V | undefined;
    /** where it is in the model's state */
    readonly read: (state: DataGridState<TRow, TNode>) => V;
    readonly same: (a: V, b: V) => boolean;
    /** what a command that changes it makes it, from the command's value */
    readonly valueOf: (command: string, value: unknown) => V;
    /** asks the parent for it (controlled), or tells it (uncontrolled) */
    readonly report: (value: V) => void;
    /** makes the model hold the prop's value (the root's own sync: never reported back) */
    readonly apply: (value: V) => void;
    /**
     * a command the parent was asked about, vetoed meanwhile, with the value it would have
     * returned: what of it is the grid's own (a toggle's anchor) still happens
     */
    readonly vetoed?: ((command: string, value: unknown) => void) | undefined;
    /** the value to start with, uncontrolled (`default…`): the grid may not take all of it */
    readonly start?: (() => V | undefined) | undefined;
}

/**
 * A piece of state a root's props control (the active position, the sort, the expanded rows,
 * …): its prop, its handler, its default, read from the root's latest props. A feature's root
 * binding gives its own (`FeatureRoot.controlled`): the same helper binds it.
 */
export interface ControlledProp<TProps, TState, V>
    extends Pick<
        ControlledState<unknown, unknown, V>,
        "prefix" | "same" | "apply" | "vetoed"
    > {
    readonly prop: (props: TProps) => V | undefined;
    readonly onChange: (props: TProps) => ((value: V) => void) | undefined;
    /** where it is in the model's state */
    readonly read: (state: TState) => V;
    /** the value to start with, uncontrolled, when the grid may not take all of it */
    readonly start?: ((props: TProps) => V | undefined) | undefined;
    /** what a command makes it, from the command's value; without it, that value itself */
    readonly fromCommand?: ((command: string, value: unknown) => V) | undefined;
    /**
     * followed before the data props, and settled with them: `"layout"`, a layout input, first
     * of all (Epic #148: a column's widths, order or collapse, so a position they move settles in
     * the same pass); `true`, right after them (the active position: valid before the rows change,
     * it survives them); else after the data props
     */
    readonly first?: boolean | "layout" | undefined;
}

/** A controlled piece over the root's latest props: its prop, its handler, its default. */
export function controlledProp<TRow, TNode, TProps, V>(
    latest: () => TProps,
    spec: ControlledProp<TProps, DataGridState<TRow, TNode>, V>,
): ControlledState<TRow, TNode, V> {
    const { start } = spec;
    return {
        prefix: spec.prefix,
        read: spec.read,
        same: spec.same,
        apply: spec.apply,
        vetoed: spec.vetoed,
        valueOf: spec.fromCommand ?? ((_, value) => value as V),
        prop: () => spec.prop(latest()),
        report: (value) => spec.onChange(latest())?.(value),
        start: start && (() => start(latest())),
    };
}

/** A piece of state bound to the model: what the root runs on it, whatever its value's type. */
export interface Controlled {
    /** moves the model to the controlled value, when it is not there */
    readonly follow: () => void;
    /** after the data props: follows, and tells the parent a value the model could not take */
    readonly settle: () => void;
    /** at mount, uncontrolled: tells the app a value to start with the model did not take as given */
    readonly start: () => void;
}

/** What the root's guards share: whether it is syncing a prop, or applying the data props. */
export interface ControlledFlags {
    /** a command the root runs to follow a controlled prop: the guard lets it through */
    syncing: boolean;
    /** the root is applying the data props: a controlled value they move is settled after */
    applying: boolean;
    /** the root is released (unmounted): its guards let every command through, nothing is told */
    released: boolean;
}

/**
 * Guards a controlled piece of state: a command that would change it asks the parent and is
 * vetoed; a change the guard let through (uncontrolled, or the grid's shape moved it) is told.
 */
export function bindControlled<TRow, TNode, V>(
    model: DataGridModel<TRow, TNode>,
    flags: ControlledFlags,
    spec: ControlledState<TRow, TNode, V>,
): Controlled {
    model.use((ctx, next) => {
        if (flags.released || !ctx.command.startsWith(spec.prefix)) {
            return next();
        }
        const result = next();
        if (
            ctx.dryRun ||
            flags.syncing ||
            spec.prop() === undefined ||
            !result.ok
        ) {
            return result;
        }
        const value = spec.valueOf(ctx.command, result.value);
        if (!spec.same(value, spec.read(model.state))) spec.report(value);
        spec.vetoed?.(ctx.command, result.value);
        return veto(`${spec.prefix}* is controlled`);
    });
    const sync: Sync<V> = { following: false, carried: null, prop: undefined };
    model.subscribe(({ before, after }) => {
        if (
            flags.released ||
            sync.following ||
            spec.same(spec.read(before), spec.read(after))
        ) {
            return;
        }
        if (spec.prop() !== undefined) {
            // controlled, moved by another piece's prop: its value stands (followControlled)
            if (flags.syncing) sync.carried = "moved";
            // controlled: decided once every prop is applied (settleControlled)
            if (flags.syncing || flags.applying) return;
            // controlled, moved by another piece's own commit (an uncontrolled order's move):
            // told now, and its value stands too, its prop unchanged never pulling it back
            sync.carried = "told";
        }
        spec.report(spec.read(after));
    });
    return {
        follow: () => followControlled(model, flags, spec, sync),
        settle: () => settleControlled(model, flags, spec, sync),
        start: () => startControlled(model, spec),
    };
}

/** A piece's own following: its sync running, a value another piece's moved, its prop then. */
interface Sync<V> {
    /** its own prop is being applied: not told back */
    following: boolean;
    /**
     * another piece's prop moved it (an order, the active cell) while its own prop stayed, and
     * whether the parent was told so (once)
     */
    carried: "moved" | "told" | null;
    /** its prop when the root last settled */
    prop: V | undefined;
}

/**
 * Moves the model to the controlled value, when it is not there; not when another piece moved it
 * and its prop is the one it settled with (the moved value stands, told at the settle).
 */
function followControlled<TRow, TNode, V>(
    model: DataGridModel<TRow, TNode>,
    flags: ControlledFlags,
    spec: ControlledState<TRow, TNode, V>,
    sync: Sync<V>,
): void {
    const value = spec.prop();
    if (value === undefined) return;
    if (sync.carried) {
        if (sync.prop !== undefined && spec.same(value, sync.prop)) return;
        sync.carried = null;
    }
    if (spec.same(value, spec.read(model.state))) return;
    flags.syncing = true;
    sync.following = true;
    try {
        spec.apply(value);
    } finally {
        flags.syncing = false;
        sync.following = false;
    }
}

/**
 * After the data props: the controlled value follows, and one the model could not take (a cell
 * the rows no longer have, a column no longer sortable) or another piece moved is told to the
 * parent as it settled.
 */
function settleControlled<TRow, TNode, V>(
    model: DataGridModel<TRow, TNode>,
    flags: ControlledFlags,
    spec: ControlledState<TRow, TNode, V>,
    sync: Sync<V>,
): void {
    followControlled(model, flags, spec, sync);
    const value = spec.prop();
    sync.prop = value;
    const settled = spec.read(model.state);
    if (value === undefined) return;
    if (spec.same(value, settled)) {
        sync.carried = null;
    } else if (sync.carried !== "told") {
        if (sync.carried) sync.carried = "told";
        spec.report(settled);
    }
}

/**
 * At mount, uncontrolled: a value to start with that the model could not take as given (a column
 * not sortable, single mode keeping one key) is told to the app as the grid holds it.
 */
function startControlled<TRow, TNode, V>(
    model: DataGridModel<TRow, TNode>,
    spec: ControlledState<TRow, TNode, V>,
): void {
    const start = spec.start?.();
    if (start === undefined || spec.prop() !== undefined) return;
    const held = spec.read(model.state);
    if (!spec.same(start, held)) spec.report(held);
}
