# Module 07 — Workflows Playbook

**Purpose.** Concrete, copyable workflows and prompt patterns for daily agentic work. This module assumes Modules 02–06; it is the "muscle memory" layer. Pair every section with live practice.

---

## Workflow A — Feature in an existing codebase (the default)

1. **Spec (you, 5 min).** Write: goal, constraints, acceptance criteria, files you *believe* are involved, what must not change.
2. **Explore (subagent).** "Find where <capability> is implemented, list the files and patterns used, summarize in <500 words." Keeps your main context clean.
3. **Plan (plan mode).** Feed spec + exploration summary. Read the plan. Interrogate it: "why this approach over <alternative>?" Reject once on principle if the plan is vague — second plans are consistently sharper.
4. **Execute in slices.** Approve the plan step-by-step, not wholesale, for anything > ~200 lines. Read diffs as they land, not at the end.
5. **Verify.** Run tests yourself. Ask the agent: "list what could break and how you verified each." Demand artifacts (test output, screenshot).
6. **Fresh-context review.** New session or review-subagent: "Review this diff against this spec. Look for security issues, scope creep, duplication." A fresh context doesn't share the implementer's blind spots.
7. **PR** with AI-assisted label, spec pasted into the description.

## Workflow B — Bug fix

1. **Reproduce first.** "Write a failing test that reproduces this bug" — *before* any fix. No repro, no fix.
2. **Diagnose, don't error-paste.** Have the agent state the root cause in prose and point at the lines. If its explanation is hand-wavy, it's guessing — after two failed round-trips, read the code yourself (Module 02 anti-pattern).
3. Fix → failing test goes green, everything else stays green → check the fix didn't wallpaper over the cause (defensive try/except smell).

## Workflow C — Prototype / spike (vibe mode, L0)

Declare it: separate repo/branch named `spike-*`, never merged. Go fast, don't read diffs, that's the point. Extract *learnings* into the spec for the real implementation. **The code itself is radioactive** — the real version is rebuilt through Workflow A, not promoted.

## Workflow D — Repo onboarding (new/legacy codebase)

1. Subagent sweep: "map this repo: entry points, architecture, test setup, oddities."
2. `/init` → prune → commit the CLAUDE.md/AGENTS.md (Module 03 §2).
3. Encode the first recurring procedure you learn as a skill. Repos become agent-ready incrementally, through use.

## Workflow E — Parallel delegation (Codex cloud / multiple worktrees)

For 3+ *independent* tasks: write each spec as if for a contractor (they can't ask hallway questions); launch in isolated worktrees/sandboxes; review PRs one at a time with full Module 06 gates. Never launch parallel agents on coupled code — merge hell erases the speedup.

## Workflow F — Session hygiene (any workflow)

- One task per session. New task → new session.
- Long session → compact proactively at natural checkpoints (Module 03 §4).
- Ending mid-task → have the agent write a handover note (state, decisions, next steps) to a file; next session starts by reading it.

---

## Prompt patterns that work

**Spec skeleton.**
```text
Task: <one sentence>
Context: <why, links, prior art>
Constraints: <don't touch X; use pattern Y; PR < 400 lines>
Acceptance: <observable criteria — tests, behavior, performance>
Out of scope: <explicitly>
First: propose a plan. Do not edit files yet.
```

**Force verification.**
```text
Before declaring done: run <test command>, paste the output,
and list each acceptance criterion with how you verified it.
```

**Anti-scope-creep.**
```text
You changed files outside the plan (<files>). Revert those changes
and propose them separately if you think they matter.
```

**Explanation gate (for review).**
```text
Explain this diff to me function by function: what it does,
why this approach, and what could break. If you can't justify
a line, remove it.
```

**Plan interrogation.**
```text
Give two alternative approaches with trade-offs before we commit.
Which would a senior engineer object to, and why?
```

**Root-cause gate (bugs).**
```text
State the root cause in two sentences and cite file:line evidence.
Do not propose a fix until I confirm the diagnosis.
```

---

## The one-page daily discipline

1. Name the mode (ship or throwaway?) before the first prompt.
2. Spec before prompt; plan before code; evidence before merge.
3. Read every diff that ships. If you stopped reading, stop the session.
4. Two failed error round-trips → you read the code.
5. New dependency → verify it exists and is legit (slopsquatting).
6. ⛔ zones (auth/payments/crypto/personal data/prod/migrations) → senior line-by-line.
7. Keep CLAUDE.md pruned; move repeated rules into hooks; move repeated procedures into skills.
8. End of task: what did I learn that belongs in CLAUDE.md, a skill, or the team playbook?

---

## Capstone exercise (assessment)

Ship one real, small feature end-to-end through Workflow A, producing: the written spec, the (rejected first and accepted second) plan, the labeled PR with verification evidence, and a fresh-context review report. Peer-graded against the Module 06 checklist. This is the practical exam for the program.
