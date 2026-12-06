import { readFileSync } from "node:fs";
import { join } from "node:path";
import * as core from "@fragiola/data-grid";
import { describe, expect, it } from "vitest";
import { exportedNames } from "../../../scripts/exported-names.ts";
import * as react from "../src/index";

// The React package's surface (Epic #182): the whole core re-exported, as its README says and as
// the Vue and Angular packages do, so that an app installs and imports one package; the features
// stay in their own entries.

const read = (path: string) =>
    readFileSync(join(import.meta.dirname, "..", path), "utf-8");

/**
 * The names the package declares over the core's of the same spelling, on purpose: the columns'
 * types with `ReactNode` as their node (`Column<Row>`, where the core's is `Column<Row, Node>`).
 */
const OVER_THE_CORE = ["Column", "ColumnGroup", "ColumnOrGroup"];

describe("@fragiola/data-grid-react", () => {
    it("re-exports the whole core", () => {
        expect(read("src/index.ts")).toMatch(
            /^export \* from "@fragiola\/data-grid";$/m,
        );
        const exported = new Map(Object.entries(react));
        for (const [name, value] of Object.entries(core)) {
            expect(exported.get(name), name).toBe(value);
        }
    });

    it("declares no name of its own that the core exports, but the columns' types", () => {
        // a local export silently wins over `export *`: it would hide the core's
        const coreNames = new Set([
            ...exportedNames(read("../core/src/index.ts")),
            ...Object.keys(core),
        ]);
        const own = exportedNames(read("src/index.ts"));
        expect(own).toContain("DataGrid");
        expect(own.filter((name) => coreNames.has(name)).sort()).toEqual(
            OVER_THE_CORE,
        );
    });
});
