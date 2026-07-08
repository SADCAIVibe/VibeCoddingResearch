# Module 08 — The Agentic File System: Every File That Configures Your Agent (Reference)

**Purpose.** A complete catalog of the files — mostly markdown — that shape agent behavior across tools, with a strategy for managing them without duplication. Use as a lookup companion to Modules 03–04; this is reference material, not a lecture script.

**The mental model:** five categories, by *when* the file enters context.

```
1. INSTRUCTIONS   — always loaded, every session        (AGENTS.md family)
2. CAPABILITIES   — loaded on demand, when triggered    (SKILL.md, subagents, commands)
3. WORKING MEMORY — per task/session, written & read    (PLAN.md, NOTES.md, handovers)
4. HUMAN DOCS     — written for people, read by agents  (README, CONTRIBUTING, templates)
5. WEB-FACING     — for agents visiting your site       (llms.txt)
   + non-markdown config: .mcp.json, settings.json, config.toml
```

---

## 1. Instruction files (always loaded)

### 1.1 The cross-tool standard

| File | Read by | Notes |
|---|---|---|
| `AGENTS.md` | 28+ tools: Codex, Cursor, Copilot coding agent, Gemini CLI, Windsurf, Devin, Aider, Amp, Zed, Jules, Junie… and Claude Code | Originated by OpenAI, stewarded by the Linux Foundation's Agentic AI Foundation (Dec 2025). Plain markdown, no required structure. 60k+ repos. Codex caps it at 32 KiB by default — silent truncation. |

### 1.2 Tool-native dialects

| Tool | File(s) | Distinctive features |
|---|---|---|
| Claude Code / Cowork | `CLAUDE.md` | Richer native format: `@file` imports, memory hierarchy. Also reads AGENTS.md. |
| Claude Code (personal) | `CLAUDE.local.md` | Personal, per-repo overrides — auto-gitignored, never shared. |
| Cursor | `.cursor/rules/*.mdc` | MDC files with YAML frontmatter: glob-scoped activation (`globs:`), `alwaysApply`, per-directory rules. `.cursorrules` (single file) is legacy. Also reads AGENTS.md. |
| GitHub Copilot | `.github/copilot-instructions.md` | Project-wide instructions. |
| GitHub Copilot (scoped) | `.github/instructions/*.instructions.md` | Glob-pattern frontmatter (`applyTo:`) for path-scoped rules (since Jul 2025). |
| Gemini CLI | `GEMINI.md` | Same role as CLAUDE.md; hierarchical (user → project → subdirectory). |
| Windsurf | `.windsurfrules` (+ global rules in-app) | Also reads AGENTS.md. |
| OpenAI Codex | `AGENTS.md` natively; `~/.codex/AGENTS.md` for user-global | Merges user-global → repo root → subdirectory. |

### 1.3 The hierarchy (applies to most tools)

Most-specific wins; all levels merge into context:

1. **User/global** — `~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md`: your personal preferences across all repos ("answer concisely", personal aliases). Never team rules.
2. **Repo root** — `AGENTS.md` / `CLAUDE.md`: team-wide project rules. In git, PR-reviewed.
3. **Subdirectory** — `backend/AGENTS.md`, `.cursor/rules/api.mdc`: area-specific rules, loaded when working in that area.
4. **Personal local** — `CLAUDE.local.md`: your machine-specific quirks, gitignored.

**Anti-duplication rule:** a rule lives at exactly one level. If it's in the repo file, it's not in your user file too.

### 1.4 Single-source-of-truth strategy (team policy)

Write **AGENTS.md** once as the canonical file. Then:

- Claude Code, Cursor, Windsurf, Codex read it natively — nothing extra needed.
- For tools needing their own file, **point, don't copy**: a one-line `CLAUDE.md` containing `@AGENTS.md` (import), or a symlink (`ln -s AGENTS.md CLAUDE.md`), or `.github/copilot-instructions.md` saying "Follow AGENTS.md."
- Add tool-native files **only** for features AGENTS.md can't express — e.g. Cursor glob-scoped rules, Copilot `applyTo:` patterns.
- Content rules are identical everywhere (Module 03 §2): commands, conventions, constraints; short and exact; pruned quarterly.

## 2. Capability files (loaded on demand)

| File | What it defines | Key fields / notes |
|---|---|---|
| `SKILL.md` (in `.claude/skills/<name>/` or plugin) | A procedure/knowledge package, triggered when the task matches its description | Frontmatter `name` (= folder name) + `description` (the trigger, ≤1024 chars). Optional `scripts/`, `references/`, `assets/`. Open standard adopted across platforms. Module 03 §3. |
| `.claude/agents/*.md` | **Subagent definitions** — a named agent with its own system prompt, tool allowlist, and model | Frontmatter: `name`, `description` (when the main agent should delegate to it), `tools`, `model`. The reviewer/explorer/implementer division of labor from Module 04 §5 lives here. |
| `.claude/commands/*.md` | **Custom slash commands** — reusable prompts invoked as `/name` | Body is the prompt template; `$ARGUMENTS` placeholder. Team-shared when committed. Good for: `/review-pr`, `/new-datasource`, `/handover`. |
| `.claude/output-styles/*.md` | Response style presets | Rarely needed; personal preference layer. |
| Plugin bundles | Skills + connectors + commands + subagents packaged together | Distribution unit for org-wide capability (marketplaces). |

**Skills vs commands vs subagents — pick by mechanism:** a *skill* fires automatically when relevant (agent decides); a *command* fires when a human types it (user decides); a *subagent* is delegated to mid-task with an isolated context (main agent decides). The same procedure can exist as any of the three — choose by who should pull the trigger.

## 3. Working-memory files (per task/session)

Not standardized — these are *conventions*, and they matter as much as the standards:

- `PLAN.md` / `SPEC.md` — the agreed plan/spec for the current task; the artifact you review in plan mode. Commit it with the PR for provenance.
- `NOTES.md` / memory files — the agent's structured notes that survive compaction and session restarts (Module 03 §4).
- **Handover documents** — state + decisions + next steps when a task crosses sessions or agents (this project itself runs on one).
- `TODO.md` / task lists — externalized task state; harnesses increasingly manage these natively.

House rule: working-memory files are **disposable and honest** — they describe the current task truthfully and get deleted or archived at merge; they never mutate into shadow documentation.

## 4. Human docs the agent also reads

Agents read these opportunistically (and `/init` mines them when generating AGENTS.md drafts):

- `README.md` — often the first thing an agent reads; keep the quickstart real.
- `CONTRIBUTING.md` — PR conventions, commit style; agents follow them if they exist.
- `.github/PULL_REQUEST_TEMPLATE.md`, issue templates — agents fill them when opening PRs.
- `docs/`, ADRs (architecture decision records) — the deep material skills should *reference* rather than duplicate.

Implication: these files are now dual-audience. A wrong README misleads both new hires and every agent session.

## 5. Web-facing: llms.txt

`/llms.txt` — a proposed standard: a markdown file at your site root giving visiting LLMs a curated map of your site (background + links to markdown versions of key pages); `/llms-full.txt` inlines the full content. Relevant if we publish docs/APIs that others' agents will consume. Not a repo file — a website file.

## 6. Non-markdown config (for completeness)

The behavior-critical non-md files, so the map is complete (details in Module 04):

- `.mcp.json` / connector config — which MCP servers are attached, and with what scopes.
- `.claude/settings.json` (+ `settings.local.json`) — permissions (allow/deny rules for tools and commands) and **hooks** (the mechanical guardrails).
- `~/.codex/config.toml` — Codex CLI config (including `project_doc_max_bytes`, the AGENTS.md size cap).

The markdown files *ask*; these files *enforce*. A rule that must never be broken belongs here, not in prose.

---

## The one-table summary

| Category | Files | Loaded | Owned by |
|---|---|---|---|
| Instructions | AGENTS.md, CLAUDE.md (+dialects), user-level, subdirectory, *.local | Every session | Team (repo) / individual (user, local) |
| Capabilities | SKILL.md, agents/*.md, commands/*.md | On trigger | Team, PR-reviewed |
| Working memory | PLAN.md, NOTES.md, handovers | Per task | The task; disposable |
| Human docs | README, CONTRIBUTING, templates, docs/ | Opportunistic | Team; dual-audience now |
| Web-facing | llms.txt | By visiting agents | Docs owners |
| Enforcement (non-md) | settings.json, .mcp.json, config.toml | Always | Team + security review |

## Exercises

1. Inventory a team repo: which of the six categories exist? Which rules are duplicated across levels? De-duplicate to one level each.
2. Implement the single-source-of-truth pattern: write AGENTS.md, make CLAUDE.md an `@AGENTS.md` pointer, verify both Claude Code and one other tool behave identically.
3. Take one procedure and implement it three ways — skill, slash command, subagent. Discuss which trigger-owner fits it best.

## Key sources

agents.md spec · Anthropic skills & memory docs · Cursor rules docs · GitHub Copilot custom-instructions docs · llmstxt.org · comparison guides (self.md, morphllm, deployhq) — links in `vibe-coding-research.md` appendix.
