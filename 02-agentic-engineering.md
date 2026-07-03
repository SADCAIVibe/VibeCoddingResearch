# Module 02 — The Agentic Engineering Discipline

**Learning objectives.** After this module you can: (1) describe the role shift from author to director/reviewer; (2) run the core loop — spec → plan → execute → verify; (3) apply the progressive-trust ladder to decide how much autonomy an agent gets; (4) classify any task into the right working mode before starting.

---

## 1. The role shift

With agents, the developer's job moves from *writing* code to *directing and verifying* it. The literature describes this as developers "acting as product managers rather than code authors." Practically, your leverage now comes from three skills:

1. **Specification** — saying precisely what you want, including what "done" means.
2. **Context engineering** — giving the agent the right (and only the right) information (Module 03).
3. **Verification** — proving the output is correct before it merges (Module 06).

Writing code by hand is now the fallback, not the default. But *reading* code remains non-negotiable for anything that ships — that is the line between this discipline and vibe coding.

## 2. The core loop

Every non-trivial agentic task follows the same loop. Skipping a stage is how slop happens.

```
SPEC ──► PLAN ──► EXECUTE ──► VERIFY ──► (REVIEW & MERGE)
  ▲                              │
  └────────── iterate ───────────┘
```

**SPEC.** Before touching the agent: what is the task, what are the constraints, what does success look like, what must NOT change? A spec can be three sentences — but it must exist. If you can't state the acceptance criteria, you're not ready to prompt.

**PLAN.** For anything non-trivial, force the agent into a planning step before it edits (Claude Code plan mode / Codex `/plan`). Read the plan. This is the cheapest point to catch a wrong approach — a bad plan costs seconds to reject; bad code costs hours to unwind. Rule of thumb: **plan mode is the default; skipping it is the exception you justify.**

**EXECUTE.** The agent works. Your job: watch for scope creep, stop early when it goes sideways (don't let it "fix" its way deeper into a wrong approach — reset and re-plan), and keep changes small enough to review. Prefer several small, verifiable tasks over one heroic one.

**VERIFY.** Never accept a claim of success — demand evidence: tests pass (run them yourself or watch them run), a diff you have actually read, a screenshot, a reproducible command. If you cannot verify it, do not ship it. For agent work, verification is not a courtesy; it is the job.

## 3. Progressive trust

Autonomy is earned per task-type, not granted globally. Start agents on low-stakes work and expand as your team's verification data supports it.

| Trust level | Task types | Human involvement |
|---|---|---|
| L0 — Sandbox | Prototypes, spikes, throwaway tools | Vibe coding allowed; output never ships |
| L1 — Supervised | Boilerplate, tests, docs, refactors with test coverage | Plan reviewed; every diff read |
| L2 — Delegated | Well-specified features in familiar code | Plan reviewed; diff read; CI gates |
| L3 — Autonomous | Ticket → PR agents (Codex cloud, Copilot agent) | PR reviewed like any external contribution |
| ⛔ Escalated scrutiny | Auth, payments, crypto, personal data, prod infra, migrations | Human-implemented or line-by-line senior review — always |

Demotion rule: if post-merge fix rates, churn, or security findings climb for a task type, drop it a level and tighten gates.

## 4. Mode selection: name the mode before you start

Before any task, answer one question: **will this output ship or persist?**

- **No** → Vibe mode is legal. Move fast, don't read diffs, enjoy it. But the artifact is radioactive: it does not get promoted to production later without a full review pass — "productionizing" a vibe prototype means re-verifying every line, not renaming the repo.
- **Yes** → Agentic engineering mode. Full loop, gates apply.

The most dangerous failure pattern is **mode drift**: a prototype that quietly becomes production. Every incident in Module 01 §4 is a mode-drift story.

## 5. Anti-patterns

- **Accept-all reflex.** Approving diffs without reading. If you notice you've stopped reading, stop the session.
- **Error-paste loop.** Pasting errors back repeatedly without diagnosing. After two failed round-trips, read the code yourself and re-plan.
- **Heroic prompt.** One giant prompt asking for a whole system. Decompose.
- **Comprehension debt.** Merging code no one on the team understands. Ronacher's "coming loop" warning: competitive pressure will push toward hands-off loops, but shipping code no human comprehends is an organizational risk you must budget deliberately, not drift into.
- **Trusting self-reports.** "All tests pass" from an agent is a hypothesis, not a fact.

## 6. Team-level practices

- AI-heavy PRs get **flagged as such** and receive heightened review (CodeRabbit found ~1.7x more major issues in AI co-authored PRs).
- Small PRs: DORA data shows large AI-enabled changes reduce delivery stability (~7.2%) even when block-level quality improves.
- Keep juniors in the loop deliberately: restructure entry-level work around reviewing, validating, and testing agent output — the pipeline of future seniors depends on it.

---

## Exercises

1. Take a real backlog ticket. Write the SPEC (constraints + acceptance criteria) in ≤6 sentences. Have a peer attack it for ambiguity.
2. Run the same ticket through plan mode in your harness. Reject the first plan with one sentence of feedback; compare the second plan.
3. Classify your team's last 10 merged PRs on the trust ladder. Were any at ⛔ scrutiny level without senior line-by-line review?
