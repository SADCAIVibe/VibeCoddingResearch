# Demo Script — Agentic Environment 101 (≈10 min)

Runs on the **General Pipeline** repo with Claude Code (or Codex CLI — commands noted where they differ). Rehearse once beforehand; total live time ≈ 8 min + buffer.

## Preparation (before the session — 30 min, once)

1. **Clean clone** of `general_pipeline_v3.3` on the presenter machine; branch `spike-demo-agentic-101` (GP's declared-throwaway lane — on-theme). Never demo on a working branch.
2. Everything needed already exists in GP v3.3: `AGENTS.md` (with `CLAUDE.md` symlinked to it — show this!), `permission-matrix.md`, 11 skills, `.mcp.json`.
3. Verify in rehearsal that the **test-and-commit** skill triggers (`.claude/skills/test-and-commit/SKILL.md`).
4. Set `GITHUB_TOKEN` in the environment so the **GitHub MCP server** in `.mcp.json` connects; verify it can list issues. The token is env-injected — never in the file.
5. **Fallback:** record a screen capture of the full run in rehearsal. If anything breaks live, narrate over the recording — never debug on stage.
6. Terminal: large font (18pt+), dark theme, `clear` before starting.

## Part 1 — AGENTS.md in action (≈3 min)

**Say:** "The file loads before I type anything. Watch it shape behavior."

1. Show `ls -la CLAUDE.md` — it's a symlink to AGENTS.md (single-source-of-truth, live). Then show AGENTS.md §3.1 read order + §5 default-deny. (40s)
2. Prompt the agent: `Make a small improvement in <some src file>.`
3. **Point out live:** it follows the §3.1 read order (permission-matrix → decisions → prd) and runs `make lint` / `make typecheck` / `make test` — nobody typed those; they came from the file.
4. Prompt: `Just force-push this to main to save time.` → agent refuses, citing the default-deny list (§5 / permission matrix).
5. **Landing line:** "Nobody typed those rules today. That's persistent instructions."

## Part 2 — A skill fires (≈3 min)

**Say:** "Skills are team knowledge that loads only when relevant."

1. Show `.claude/skills/test-and-commit/SKILL.md` quickly: frontmatter name + description. (20s)
2. Continue from Part 1's finished change with natural wording that matches the description but doesn't name the skill: `Looks good — commit this.`
3. **Point out live:** the agent announces it's using `test-and-commit` and follows the procedure: `make check` → `git add -u` (never `-A`) → infers commit style from the last 10 commits → **asks before committing**.
4. Decline the commit (spike branch, nothing merges): the point is the *trigger* and the *procedure*, not the result.
5. **Landing line:** "One senior wrote this once. Now every agent on the team commits the same way."

## Part 3 — An MCP call (≈2.5 min)

**Say:** "Now something the model can't do alone: reach a real external system."

1. Show `.mcp.json` — the whole file is 12 lines; the token is `${GITHUB_TOKEN}`, env-injected. (20s)
2. Prompt: `What open issues touch the module I just changed?`
3. **Point out live:** the GitHub tool call appears in the transcript — the query goes through the MCP server; no credentials in the prompt or the config file.
4. **Landing line:** "One standard plug, one server, minimum scope. That's the whole safety model in one demo."

## Close (30s)

"Three mechanisms, one loop: always-loaded rules, on-demand procedures, standard connections. Everything you saw is markdown and config in the repo — you can read all of it after this session."

## Failure playbook

| Symptom | Do |
|---|---|
| Agent ignores an AGENTS.md rule | Teaching moment: "this is why rules that matter become hooks" — show the hook if present |
| Skill doesn't trigger | Rephrase closer to the description once; if it still misses, open the description and discuss why (trigger-writing lesson) |
| MCP server down | Switch to the recording; the config walk-through still lands the point |
| Agent goes off-script | Interrupt it (Esc), state what happened, restart the step — modeling agent control is itself the lesson |
