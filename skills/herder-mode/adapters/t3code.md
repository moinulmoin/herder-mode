# T3 Code adapter

Use the live tool schemas, not a guessed command. This adapter is for the current task, not a persistent bot. Stay on this machine unless the user requests otherwise.

- When delegation is warranted, check `orchestrator_capabilities` once if exposed. It returns a short list; use targeted search for a requested model before declaring it missing. Use reported provider, model and supported options only. Never read sign-in files. If the toolkit is missing, use supported local tools; explain a material limitation once.
- Use `delegate_task` for a child, not a new top-level thread. The child receives only `task`, not your chat. Include the goal, paths, baseline, boundaries, expected evidence and any applicable instructions directly. Do not send secrets or the full conversation. Do not assume the skill or a file outside the checkout exists there.
- Read-only investigations can share the working copy. For parallel writers use `isolation: "worktree"` if supported, with one owner per scope. Check the base first: an isolated checkout may not see uncommitted edits. If needed inputs aren't visible, keep implementation local. Don't stash, reset or commit someone's changes to enable isolation.
- Retain task IDs and worktree/branch references. Continue independent work, then rely on completion wake-ups. Don't poll a running child. Use `task_status` for an outstanding result after wake-up if needed; a turn with live children is not done. If dispatch was ambiguous, reconcile before retrying. Stop obsolete work with `task_cancel` when safe.
- Inspect worker diffs against the intended base, integrate only reviewed changes in dependency order, and test the combined checkout. Reviewers need the actual final diff, including uncommitted changes. A worker branch is not a delivered result. No automatic PRs, scheduled tasks, workspace setup or background infrastructure.

Reference: [T3 subagents](https://t3.codes/docs/subagents) and [v0.1.16 tool definitions](https://github.com/pingdotgg/t3code/blob/v0.1.16/apps/server/src/mcp/toolkits/orchestrator/tools.ts).
