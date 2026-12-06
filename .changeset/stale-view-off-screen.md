---
"@fragiola/data-grid": patch
---

Fix: rows changing off screen (`rows.changed`) no longer leave the view stale when a feature's state changed in the same commit (a cell range dropped with its row's key kept being painted).
