# Prove the outcome

- Pair each meaningful acceptance criterion with an observation that could disprove it. Derive expected results independently of implementation output. For example, compute an expected aggregate from a small fixture before comparing the API and UI.
- Use the project's actual commands. Start targeted, widen based on risk. Exercise a happy path and the most consequential boundary or failure. Run integration checks on the final combined tree, not just individual workers' branches.
- For a new deliverable, verify startup from the documented instructions in a clean, isolated copy when feasible. Check for missing files, implicit local setup and generated clutter. Never wipe a user's working tree for a clean test.
- Keep the checks honest: no weakened assertions, changed reference images or skipped failures to turn a run green. Record pass, fail or unverified with the relevant command, observation or blocker. Summarize evidence; don't dump logs.
