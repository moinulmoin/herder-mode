# Worker and tool preferences

The parent is the user's choice. These preferences never require a worker. For a real choice, read `~/.config/herder-mode/preferences.md` if present on this host. It is optional, personal and outside the project. Without it, use `auto`. Don't search other files for preferences.

Resolve each role separately: **current task > current conversation > personal defaults > auto**. A task override expires with that task. A session override stays in that conversation only. An explicit `auto` clears a lower preference for its scope. Save a default only on explicit request; update just that key, never store credentials. A request to use a model or tool is not permission to change accounts, billing or access.

Use one `- role: preference` line per choice. Worker roles: `plan`, `implement`, `ui`, `review`, `verify`. Use an available provider/model pair or `auto`. Tool roles: `browser`, `design`, `mobile`. For example, “use A for reviews this session, but B for this patch” changes only `review`: B now, A next task, personal default in a new chat.

For `auto`, prefer doing the work directly. When delegating, match the actual stack, inputs and required tools; prefer another model family for independent review. Use the host default if there is no evidence for a better choice. Don't invent identifiers, silently replace an explicit choice or pretend a self-check is independent. If an explicitly required worker is unavailable, mark that step blocked and continue only independent work. A personal tool preference applies only within the host's permissions and the user's request.
