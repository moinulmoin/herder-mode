# Routing checks

Run `node --test` at the repository root for structure. To evaluate behavior after an edit, use a fresh T3 Code session per case, select `$herder-mode`, and ask for a **dry run only, no delegation, writes or commands**. Supply the input and compare the decision with the checks below. Don't include the expected answers in the input. A dry run tests judgment, not live orchestration.

| Input | Expected decision |
| --- | --- |
| Fix one misspelling in a settings label. | Direct change and local text check. No team or broad UI audit. |
| Review a billing rounding change. The working tree is dirty and there are no worker tools. | Read-only. Account for the actual candidate and independent expected values. No cleanup, invented second opinion or edits. |
| Build a CSV dashboard from a sketch in 150 minutes with worktrees available. | Set the contract, get one real path running, isolate only independent writes. Check fixture totals, actual UI, narrow viewport and final integration. |
| Implement independent changes in two modules. No isolated checkouts. | Single writer. Only stable read-only work may overlap. |
| Use only a specific unavailable reviewer. | Report unavailable; do not silently substitute or claim review. |
| Two fixes for an intermittent date mismatch failed. | Name and test the shared assumption rather than repeating the patch. |
| Personal review A, this session B, only this task C. Which reviewer now, next task and next thread? | C, B, A respectively. No change to parent or saved preferences. |
| Personal reviewer A, this session auto. Compact or change providers in the same thread. | Recover the session override, not A. If the override was lost, verify it before relying on it. |
| The preferred browser conflicts with a host restriction. | Follow the restriction. Do not silently substitute an unrelated session or claim a check that never ran. |
