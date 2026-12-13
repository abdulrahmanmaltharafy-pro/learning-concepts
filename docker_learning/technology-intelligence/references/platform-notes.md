# Platform notes

## OpenCode V2 (verified in this environment)

- Installed version: v2.4.2.
- Skills are discovered from `~/.config/opencode/skills`, `~/.claude/skills`, `~/.agents/skills`, project `.opencode/skills`, and any `skills` array in `opencode.json(c)`.
- This system is registered globally through `~/.config/opencode/opencode.json` → `skills: ["D:/learning_concepts/docker_learning/technology-intelligence/skills"]`. The absolute path is machine-specific; update it if the workspace moves.
- A skill ID is its directory name, not the frontmatter `name`. Load it with the `skill` tool using the exact ID, or mention `@<id>` in a prompt.
- `description` makes a skill visible to the model. All seven skills are model-invoked.
- Supporting files are reached by relative paths from `SKILL.md`; shared references live in `../../references/`.
- Delegation: OpenCode has a `subagent` tool. Built-in `general` and `explore` run in fresh background sessions and can load skills. Use one child per selected domain when the tool is available.
- Config changes apply live; `opencode reload` forces a full reload. No restart is needed.
- Two harness automations are configured in this project: Daily Radar at 20:00 every day and Weekly Intelligence at 16:00 every Friday. The timezone is stored as IANA `Asia/Riyadh` (UTC+03:00, no DST); the harness rejected the Windows name `Arab Standard Time`.
- Each automation targets a fresh `general` subagent session. A `general` subagent cannot launch further subagents, so scheduled runs use the sequential-inline fallback in the coordinator. There is no other monitoring; a trigger is missed if OpenCode is not running.

## Portability

Other agents may not expose `subagent`, may not let skills invoke one another, and may not support automation. For those agents:

- Run the selected specialized skills sequentially inline.
- Use the same references and templates; they are plain Markdown.
- Do not claim delegation, scheduling, or continuous monitoring.
- Keep frontmatter to `name` + `description`; OpenCode-only fields are unnecessary.

## Source basis

OpenCode V2 Skills and Agents documentation (<https://opencode.ai/docs/skills/>, <https://opencode.ai/docs/agents/>) and Anthropic's Agent Skills repository (<https://github.com/anthropics/skills>) were checked. The specification site <https://agentskills.io/specification> was unreachable from this environment, so no unverified spec detail is asserted here.
