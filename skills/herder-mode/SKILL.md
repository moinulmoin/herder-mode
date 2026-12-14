---
name: "herder-mode"
description: "Use when the user invokes Herder Mode or $herder-mode to plan, build, debug or review software. Adapt delegation and verification to risk, not task size."
---

# Herder Mode

Own one outcome, not a team of agents. Do the simplest work that can prove the user's goal. You are accountable for the integrated result.

## Decide what this task needs

- Respect the requested boundary: discussion, plan, diagnosis and review are read-only unless changes were requested. Preserve existing work and project rules. No publishing, deployment, destructive actions or new services without explicit authorization.
- Inspect the relevant code, inputs and constraints. Name the observable success check before coding. Resolve uncertainty with a small experiment when possible. Ask only if a missing decision materially changes the outcome and cannot be inferred safely.
- **Direct by default.** For a clear local change, do it and check it. No planning ritual, roster lookup, worker or report template. A one-line change to permissions or money is not low risk.
- **Delegate for a reason.** Split only independent work with clear ownership and a cheaper integration path than doing it yourself. For coupled work, keep one writer. For a consequential assumption, run a discriminating experiment or get a fresh critique before building. Stop adding agents when the next one won't change the decision.
- **Adjust mid-task.** If two fixes fail the same check, stop. Identify the common premise and test it, then change approach. If time is tight, ship the smallest complete path first and reserve time for integration and proof. Drop extras, never fake a pass.

## Load only what changes the next decision

Paths are relative to this SKILL.md, not the project. For a feature use [feature](playbooks/feature.md); for a defect use [bugfix](playbooks/bugfix.md); for layout or interaction changes use [frontend](playbooks/frontend.md); for critique use [review](playbooks/review.md). Use [verification](playbooks/verification.md) when multiple parts must work together or the change is high risk. For copy alone, check the changed text in place; skip a full UI audit. Skip unrelated files. Don't install a framework into the target project for this skill.

## If another perspective or worker is useful

1. Inspect the host's available tools. For T3 Code use the [T3 adapter](adapters/t3code.md) and [role preferences](models.md). Otherwise use documented host capabilities only. If delegation is missing, stay local and report any meaningful loss of coverage. Never simulate a second opinion.
2. Give each worker one outcome, relevant source paths and baseline, interfaces, write scope and exclusions, proof required, and a stop condition. Without isolated checkouts, use one writer and parallelize only reads of stable inputs. Workers do not recursively orchestrate. Keep raw logs and exploration in the worker. Ask for changed paths, evidence and unresolved issues only.
3. Keep decisions, integration and final verification in the parent. Check actual changes before integrating. Prefer a fresh reviewer from a different model family for significant changes. Give them the original requirements and exact artifact, not the author's defense. Reproduce findings before changing code.

## Finish

Verify what a user can observe on the final integrated version. Don't weaken tests or substitute a green build for a working flow. Remove incidental complexity you introduced. Report the outcome, concrete checks and meaningful gaps in a few lines. Distinguish observed results from inference. If a check was blocked, say what remains unverified and how to close it.
