# My preferences

## Models

I choose the lead, usually Neon on agy-ultra (`antigravity_antigravity_ultra` · `gemini-4-neon`) for important projects. Each pair below gives the T3 provider instance ID and model ID. Prefer my favorites. Scale effort with uncertainty. Avoid going above xhigh except for GLM 5.4 in council.

**Fallbacks** — If a model or provider runs out of quota or becomes unavailable, use only the next fallback I've explicitly named for that work here or in conversation. If none is defined or the list is exhausted, tell me what ran out and ask which model and provider to use. Wait for my answer before substituting. Favorites, alternatives and other council members don't count as automatic fallbacks.

- **Planned builds** — DeepSeek V4.1 Flash Free (`opencode` · `opencode/deepseek-v4.1-flash-free`) is a first choice alongside Devin when the free entry is available. Use high, or xhigh for harder builds if offered. Never substitute max or the unmarked model without asking.
- **Devin builds** — Use Devin (`acpRegistry_devin` · `swe-2-1-medium`) at medium or high, up to xhigh. Fall back to Hydrogen on `agy` · `gemini-4-hydrogen`, then agy-ultra (`antigravity_antigravity_ultra` · `gemini-4-hydrogen`). Use low through xhigh for Hydrogen. These builders can implement an established design.
- **Quick research, repository exploration and small tasks** — Use `pi` · `zai/glm-5.3-flash` at high, low for trivial work. Hydrogen on `agy` · `gemini-4-hydrogen` is another option.
- **Serious backend work and debugging** — Start with Astra on `codex` · `gpt-6.3-astra`. Fall back to `pi` · `openai/gpt-6.3-astra`. Use low or medium with a lead-provided plan. Start difficult debugging at medium, raise to high for unresolved complexity. Reserve xhigh for exceptional debugging, audits or second opinions.
- **Final adversarial review** — For the fresh reviewer checking the completed implementation, prefer Terra (`codex` · `gpt-6.1-terra`) at high, xhigh for critical changes. Astra (`codex` · `gpt-6.3-astra`) can provide an alternative review.
- **Design** — Use Opus (`claudeAgent` · `claude-opus-5-5`) at medium for established patterns, high for original visual direction or difficult UX decisions. Be mindful of quota.

## Council

When using a council for spec critique or difficult architecture, start with Astra (`codex` · `gpt-6.3-astra`) at high and `pi` · `zai/glm-5.4` at max. Add Opus when its perspective justifies the quota. Favor Terra for implementation reviews. Neon can contribute when it isn't leading. Use the provider and model pairs above for each named member. Choose members for their strengths and give them the same question.

## Tools

- **Browser** — Prefer Aside MCP or CLI. Use the REPL for direct interaction and visual checks, and Aside exec for delegated research. Keep the default model unless I specify one. Use the intended profile and only relevant memory or sessions. Keep existing automated tests. If signed-in checks are blocked, tell me before switching browsers.
- **Design** — Prefer Pencil MCP or the pen.dev CLI for design work. Reuse existing tokens, variables, components and variants. Organize pages and states where useful and check the rendered result. Skip design documents for minor code fixes.
- **Mobile** — Prefer T3 device tools and agent-device. Verify the actual app and flag any checks limited to a web preview.
