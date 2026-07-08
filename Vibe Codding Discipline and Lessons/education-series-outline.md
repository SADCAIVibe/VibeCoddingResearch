# SADC Education Series — Agentic Engineering (outline)

Format for every session: **15–30 min lecture · ~10 min live demo · 15 min Q&A.** Each session maps to curriculum modules in `VibeCoddingResearch`; slides reuse the Session 01 template (`build_deck.js`).

| # | Session | Core content | Demo idea | Modules |
|---|---------|--------------|-----------|---------|
| 01 | **Working in the Agentic Environment** ✅ built | Agent loop, AGENTS.md/CLAUDE.md, skills, MCP, guardrails intro | AGENTS.md rule + skill trigger + MCP query on General Pipeline | 03, 04 |
| 02 | **Context Engineering Deep-Dive** | Context window as scarce resource; curation, compaction, notes/memory, subagents; writing & pruning AGENTS.md hands-on | Same repo question with vs without a subagent; live compaction; prune a bloated CLAUDE.md | 03 |
| 03 | **Writing Skills That Fire** | SKILL.md anatomy, trigger-description craft, scripts/references, testing & evaluating skills | Write a real team skill live from zero, watch it trigger, fix a description that doesn't | 03, 04 |
| 04 | **The Discipline: Spec → Plan → Execute → Verify** | Mode selection (vibe vs agentic), progressive-trust ladder, plan mode habits, anti-patterns | One backlog ticket end-to-end with plan rejection and verification evidence | 01, 02, 07 |
| 05 | **Guardrails & Security** | Instructions vs mechanical enforcement; hooks, permissions, dev/prod separation; slopsquatting & dependency rules; AI-aware review checklist | Hook blocks a red commit live; hallucinated-package hunt; review a real AI PR against the checklist | 06 |
| 06 | **Harnesses & Orchestration** | Batteries-included vs minimal harnesses, subagent patterns, parallel delegation, harness loops and comprehension debt | Manager/worker parallel run in worktrees; fresh-context reviewer subagent | 04, 05 |
| 07 | **Cowork for Non-Dev Work** | Same discipline for documents, data analysis, ops; connectors, plugins, projects | A real reporting task end-to-end in Cowork with a connector | 05 |
| 08 | **Capstone & Certification** | Teams present their Workflow-A capstone (spec, plans, labeled PR, review report); peer grading vs Module 06 checklist | Participants demo their own work | 07 |

## Cadence & ownership

Weekly or bi-weekly fits the program calendar (100% adoption target mid-July, Advanced level by end of August 2026). Sessions 02–03 are the Context Engineering / Agentic Config content owned by Umut + collaborator; 05 benefits from a security-minded co-presenter; 08 is assessment.

## Per-session production checklist

- [ ] Adapt `build_deck.js` (title, content slides) → regenerate PPTX
- [ ] Demo prepared on a clean branch + recorded fallback
- [ ] Q&A cheat sheet updated with questions actually asked last session
- [ ] Attendance + capstone tracking for the guild program targets
