# Trace the failure

- Capture the failing input, expected behavior and actual result. Reproduce locally if safe. If you can't, isolate the uncertainty and label any theory as a hypothesis.
- Trace the first divergence across boundaries. Choose a check that distinguishes your explanation from the strongest alternative. Prefer a small regression test that fails on the original behavior.
- Fix the cause, not the last visible symptom. Don't add a retry, fallback or null guard unless it represents valid behavior. After two failed attempts, stop patching and retest the premise.
- Replay the original failure and a nearby valid case. Confirm the new check would catch a regression. If only diagnosis was requested, stop before editing and provide the smallest proposed change.
