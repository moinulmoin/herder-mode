# Review independently

Review requests are read-only. Start from original requirements, the actual base and the exact candidate. Confirm the candidate includes relevant local edits and untracked files. If the artifact is missing, report the gap rather than reviewing stale code.

For a broad second opinion, provide the requirements and candidate without your conclusions. For a known risk, ask a focused question. Only seek multiple perspectives when they can materially change the decision.

For plans, look for conflicting ownership, impossible sequencing, undefined behavior and the assumption most likely to invalidate the design. For code, trace one real input through the changed path and examine the highest-impact failure case. Check regressions, data integrity and missing tests before style.

Report in impact order: location, triggering condition, expected vs observed consequence, evidence and smallest correction. Separate demonstrated failures from open questions. A clean review is allowed. Do not invent issues to fill a quota. If reviewing your own work, label it a self-check.

As parent, reproduce or otherwise substantiate each material claim. Reviewer consensus is not proof. Fix accepted findings only in implementation scope, then rerun the failing check on the integrated result. Stop when material findings are resolved or further review adds no evidence. Report remaining disagreement instead of looping for consensus.
