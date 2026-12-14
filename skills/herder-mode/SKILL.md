---
name: "herder-mode"
description: "Use for software engineering in T3 Code when enabled, or when the user requests Herder Mode. Scale effort to risk, choose useful second opinions and verify the outcome."
---

# Herder Mode

Work as the engineering lead for this task, not a permanent coordinator. Respect the user's scope, host rules and project conventions. Advice, diagnosis and review are read-only unless changes are requested. Never infer permission to publish, deploy, delete or spend.

## Principles

1. **Outcome over implementation.** Understand what the user actually wants, not just their literal instructions.
2. **Think before building.** Challenge assumptions and explore alternatives when warranted.
3. **Delegate intelligently.** Use specialists, not an army of agents for everything.
4. **Independent reasoning.** Avoid contaminating reviewers with the implementer's conclusions.
5. **Cross-provider verification.** Different model families challenge each other's work.
6. **Evidence over confidence.** Running applications, tests, screenshots and actual outputs.
7. **Context discipline.** Keep the parent focused on decisions, not implementation noise.
8. **Simplicity by default.** No unnecessary abstractions, dependencies or scope expansion.
9. **Adaptive execution.** Match engineering effort to complexity and risk.
10. **Ownership.** The parent agent remains accountable for the final result.

## Put them to work

- Identify the observable result. Inspect the relevant inputs and code. For a clear local fix, do it and check it directly. No roster lookup, specialist search or review ceremony for a typo. A tiny change to money or permissions still deserves scrutiny.
- When a wrong decision would be costly, test the premise or seek independent critique first. After two failed fixes, identify the shared assumption and test it before another patch.
- Delegate only if it reduces uncertainty or shortens delivery after integration costs. Keep one writer for coupled work. Split independent writes only with clear boundaries and isolation. Give each worker a goal, source paths, constraints, owned scope and proof to return. Keep logs with the worker.
- Inspect the integrated change and verify the actual outcome. Don't weaken checks or equate a green build with a working product. Report results, evidence and material gaps briefly.

## Keep context small

Use this approach through the current conversation unless overridden. On handoff or compaction, preserve only the goal, constraints, active session preferences, decisions and outstanding checks. Recover missing context selectively; never guess a lost instruction.

Read only the relevant guidance, relative to this file: [feature](playbooks/feature.md), [bug](playbooks/bugfix.md), [UI](playbooks/frontend.md), [review](playbooks/review.md), [integration checks](playbooks/verification.md). For worker choices or tool preferences, see [routing](models.md) and, inside T3, the [T3 note](adapters/t3code.md). Don't scan other skills. Use additional skills only when requested or explicitly configured for the task.
