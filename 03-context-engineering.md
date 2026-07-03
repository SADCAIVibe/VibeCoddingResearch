# Module 03 — Context Engineering

**Learning objectives.** After this module you can: (1) explain why the context window is the binding constraint on agent quality; (2) write and maintain an effective CLAUDE.md / AGENTS.md; (3) apply the four context-management techniques — curation, compaction, memory/notes, and subagent isolation; (4) decide what belongs in persistent instructions vs on-demand skills vs the prompt.

---

## 1. The core idea

**Context engineering is finding the smallest set of high-signal tokens that maximizes the likelihood of the outcome you want** (Anthropic's formulation). Models degrade as context fills: instructions get lost, attention dilutes, and long sessions "rot." More context is not better context — every token you add competes with every other token.

Consequences you will observe daily: a bloated CLAUDE.md gets half-ignored; dumping the whole repo makes answers worse; an hour-long session starts forgetting the rules from minute one.

## 2. Layer 1 — Persistent instructions: CLAUDE.md / AGENTS.md

These are the files your harness auto-loads every session. `CLAUDE.md` (Claude Code/Cowork), `AGENTS.md` (open standard — stewarded by the Linux Foundation's Agentic AI Foundation since Dec 2025, read natively by 30+ tools including Codex, Cursor, Copilot, Gemini CLI, Devin). Same job: a **README for machines**.

**What goes in** (things the agent cannot guess and gets wrong without):

- Build / test / lint commands, exactly as run (`make test`, not "run the tests").
- Non-obvious conventions and decisions: "we use X not Y because Z."
- Hard constraints: "never touch `/migrations`", "all timestamps UTC", "PRs must be < 400 lines."
- Repo map only where structure is surprising.

**What stays out:** anything the agent already does correctly (delete the instruction and test), long prose, aspirational style guides, information relevant to only one task type (→ make it a skill), secrets (never).

**Maintenance rules:**

- Start with `/init` (Claude Code) then **prune ruthlessly**. If it's too long, important rules drown — practitioners consistently report the model ignoring half of an oversized file.
- Treat it like code: review changes, keep it in git, prune quarterly.
- When the agent violates a rule repeatedly, don't just re-state it louder — consider enforcing it mechanically (hook, linter, CI) instead. Deterministic enforcement beats prompt-based enforcement.
- Codex note: AGENTS.md is truncated silently past 32 KiB by default. Stay far below that anyway.
- Hierarchy: org/user-level file for personal/global preferences, repo root for project rules, subdirectory files for area-specific rules — most tools merge them most-specific-last.

## 3. Layer 2 — On-demand knowledge: Skills

Skills (SKILL.md — now a cross-platform open standard) are markdown packages the agent loads **only when the task matches**, unlike CLAUDE.md which is always in context. Use skills for: deployment procedures, API conventions of a specific service, document-format recipes, your team's pipeline patterns. Rule: **always-relevant → CLAUDE.md; sometimes-relevant → skill; once-relevant → prompt.**

A good skill has a sharp trigger description (when to use, when NOT), step-by-step procedure, and executable scripts where determinism matters. This is the primary mechanism for encoding *team* knowledge — the "our own found experiences" layer of this program.

## 4. Layer 3 — Session hygiene: curation, compaction, notes

**Curation.** Scope what the agent reads. Point it at the two relevant directories, not the repo. Prefer "read `pipeline/loader.py` and its tests" over "look around."

**Compaction.** Long sessions must be compacted (summarize-and-restart) before quality degrades — if a session runs over ~an hour, compact proactively rather than at the forced limit. Anthropic's evals: context editing alone gave a 29% lift, +memory 39%, and cut tokens 84% on 100-turn workflows. Practical habit: finish a work unit → compact or start a fresh session with a written handover, rather than pushing one session forever.

**Structured note-taking / memory.** Have the agent maintain external notes (a `NOTES.md`, task list, or the harness's memory tool) so state survives compaction and session boundaries. What you'd tell a new teammate at handover is what belongs in notes. (This handover-document pattern is exactly how the current project moved between agents.)

## 5. Layer 4 — Isolation: subagents

Since context is the constraint, **subagents are the strongest tool**: they burn their own context window on research/exploration and return a 1–2k-token summary to the parent. Anthropic's multi-agent research system outperformed a single-agent baseline by 90.2% on internal evals largely through this isolation.

Use subagents for: codebase exploration ("find where X is handled"), independent parallel workstreams, verification passes (a fresh-context agent reviewing the main agent's diff is much less likely to share its blind spots). Codex's manager/worker subagent model and Claude Code's Task/Agent tool are the same pattern.

**Anti-pattern:** subagents for tightly-coupled sequential edits — coordination costs exceed isolation benefits.

## 6. Putting it together — where does a given piece of information live?

| Information | Home |
|---|---|
| "Run `pytest -q` before committing" | CLAUDE.md / AGENTS.md |
| "How we deploy the ASR pipeline" | Skill |
| "Fix the null-handling bug in loader.py" | Prompt (this session) |
| "What I learned exploring the legacy module" | Notes / memory file |
| "Search the repo for all users of this API" | Subagent |
| "Never commit to `main` directly" | CLAUDE.md **and** a hook/branch protection (mechanical) |

---

## Exercises

1. Run `/init` on a team repo; then delete every line the agent already gets right without it. Compare sizes.
2. Take one recurring procedure from your team (e.g., adding a new data source to the pipeline) and write it as a SKILL.md with trigger description + steps.
3. Give the same repo question ("where is retry logic implemented and is it consistent?") to (a) the main session and (b) a subagent. Compare context consumed and answer quality.

## Key sources

Anthropic, *Effective Context Engineering for AI Agents* · agents.md spec & field guides · Claude Code best-practices docs · full links in `vibe-coding-research.md` appendix.
