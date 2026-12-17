# Herder Mode

My personal engineering workflow for T3 Code. I choose the lead and we agree on what success looks like. The lead then owns implementation, review, fixes and verification. T3 handles orchestration.

The skill is two Markdown files.

- [SKILL.md](skills/herder-mode/SKILL.md) contains the ten engineering principles, how we agree on scope and when to ask for independent opinions.
- [preferences.md](skills/herder-mode/preferences.md) records which models and tools I use, how much reasoning to spend and which fallbacks I authorize.

## How I use it

At the start of a lead session, pick **Use my defaults** or **Customize**. Change only what matters, then override any choice in chat as you go. For example, “Keep the builder, but use Astra for the final review this session.” Session choices leave the saved defaults alone.

Session choices take priority over project preferences, which override global defaults. Herder reads `.herder/preferences.md` in the project root when present. “Remember this” creates or updates that file with just the requested overrides. Only an explicit request to save globally changes global defaults.

> For this project, use Hydrogen on agy for planned builds. Remember this.

A clear bug report can be enough to start. For a feature with open questions, I want the lead to read the code first, interview me about the remaining decisions and challenge shaky assumptions before we settle on a spec. Once we agree, the lead works through completion and tells me what it verified, what remains uncertain and where it needs my input.

For example, here are three prompts I'd use in a T3 thread.

**Scope a feature**

> I want offline meeting transcription. Check how recordings work today, then interview me about what belongs in v1. Bring me a short spec for approval before you start building.

**Fix a bug**

> Cancelling transcription sometimes leaves the recording pill spinning. Reproduce it, fix the cause and verify that I can start another recording immediately afterward.

**Challenge a decision**

> Run the queue design through the council. Give everyone the same requirements and let them propose solutions independently before showing them our design. Tell me which trade-offs would change your recommendation.

For a complex new feature or product, the lead can ask a council to challenge the spec before I approve it. Members work independently from the same brief. Once that decision is settled, the individual implementation tasks can share the same plan.

Once the implementation passes its initial checks, one fresh reviewer tries to find where it breaks against the agreed requirements. The lead checks the evidence, rejects false positives, fixes material problems and reruns the relevant checks. An earlier spec review doesn't replace this final pass.

A backend label alone tells me little about the work. Porting a known fix goes to SWE 2.1 or Hydrogen. A tricky backend change can use Astra at low or medium. For an unexplained race, I might ask Astra at high to isolate the cause, then hand the fix back to a builder. Terra at xhigh is my usual final reviewer. I reserve Astra at high for deep reviews of specific complex risks.

## Install and activate

Use the [skills.sh CLI](https://skills.sh/docs/cli) with Node.js and npx to install or refresh Herder Mode in `~/.agents/skills/herder-mode`. This command targets only the universal skill directory.

```sh
npx skills@latest add moinulmoin/herder-mode --global --agent universal --skill herder-mode --yes
```

In a T3 engineering thread, ask the lead to “Use Herder Mode.” To try a local checkout before publishing changes, point the lead directly at `skills/herder-mode/SKILL.md` in that checkout.

For automatic activation, I put this instruction in the lead provider's global instructions file, such as `~/.codex/AGENTS.md` for Codex.

> Only in a top-level T3 Code engineering thread, confirmed by host instructions or T3 tools, apply `~/.agents/skills/herder-mode/SKILL.md` unless I opt out. Read it once and recover it after context loss. Skip it outside T3 and in delegated workers.

## Make it yours

The provider IDs, quotas and tool choices are personal. For global defaults that survive reinstalls, edit [preferences.md](skills/herder-mode/preferences.md) in your own source copy and install from that repository. Match each provider instance ID and model ID to your T3 catalog. For a one-off change, say it in the thread.

> For this task, use Hydrogen on agy for the build. If that runs out, ask me before switching.

I name fallback chains only where I want automatic substitution. For example, a build that starts on Devin can move to Hydrogen on agy, then agy-ultra. If Terra runs out during review, the lead asks me first.
