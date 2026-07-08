# Module 04 — Agent Configuration & Harness Engineering

**Learning objectives.** After this module you can: (1) explain what a harness is and trace the agent loop; (2) configure tools, MCP servers, permissions, and hooks deliberately; (3) explain harness loops (long-running/orchestrated agents) and their risks; (4) audit an agent setup for over-broad access.

---

## 1. What a harness is

The model is a text-in/text-out function. Everything that makes it an *agent* is the **harness**: the program that assembles context, exposes tools, executes the model's tool calls, feeds results back, and decides when to stop. Claude Code, Codex CLI, Cursor's agent mode, and Pi are all harnesses around similar models — much of the quality difference you feel between tools is harness design, not model quality.

**The agent loop:**

```
┌─► assemble context (system prompt + instructions files + history + tool results)
│        │
│        ▼
│   model responds: text and/or tool calls
│        │
│        ▼
│   harness executes tool calls (read/write files, run shell, search…)
│        │
│        ▼
└── append results; repeat until model stops or harness intervenes
```

Two design philosophies coexist in 2026: **batteries-included** (Claude Code, Codex — rich built-in tools, permissions, subagents) and **minimal-extensible** (Pi: a <1,000-token system prompt, four core tools, and an extension system where the agent writes its own capabilities). Understanding both makes you tool-agnostic: the loop is always the same.

## 2. Tools and MCP

Built-in tools (file read/write/edit, shell, search) cover repo work. External systems — databases, Jira, Slack, cloud consoles, internal APIs — connect via **MCP (Model Context Protocol)**: Anthropic's open standard (Nov 2024, donated to the Linux Foundation Dec 2025; adopted by OpenAI, Google, Microsoft; 10,000+ public servers).

Configuration principles:

- **Minimum tool surface.** Every connected tool is (a) context cost — its description occupies tokens every turn — and (b) attack/blast surface. Connect what the task needs, not everything you have.
- **Trust MCP servers like dependencies.** A malicious or compromised server can inject prompts or exfiltrate data through tool results. Vet sources, pin versions, prefer official servers; treat tool *output* as untrusted input.
- **Read-only where possible.** A DB connector for an analysis task should not have write scopes.

## 3. Permissions: dev/prod separation for agents

The Replit incident (agent deleted a prod database during a code freeze) is the canonical lesson: **instructions are not guardrails**. The agent was told not to touch prod; only a mechanical boundary would have stopped it.

- Agents get **sandboxed or dev credentials by default**. Production credentials never sit in an agent's reachable environment.
- Use the harness's permission system deliberately: allowlist safe commands, require approval for destructive ones (`rm`, `git push --force`, migrations, deploys). Don't blanket-approve to reduce friction — that is the accept-all reflex at the infrastructure level.
- Network egress: restrict where the agent can send data, especially with untrusted web content in context (prompt-injection → exfiltration chain).

## 4. Hooks: deterministic enforcement

Hooks run **your** code at fixed points in the loop (before/after tool calls, on stop, on commit). Use them to convert prompt-rules into mechanical rules:

- Pre-commit hook runs lint + tests → the agent *cannot* commit red.
- Post-edit hook auto-formats → no style instructions needed in CLAUDE.md.
- Block-list hook rejects edits to `/migrations` or secrets files regardless of what the model decides.

Heuristic from Module 03: **every rule the agent keeps breaking should migrate from markdown to a hook.**

## 5. Subagents and orchestration

Configured subagents (own system prompt, own tool allowlist, own context) let you build a division of labor: an explorer with read-only tools, a reviewer with no write access, an implementer with full repo access but no network. Codex GA'd a manager/worker model where a coordinator drives parallel workers; Claude Code's Agent tool + worktree isolation gives the same pattern. Rules of thumb: parallelize only independent work; give each subagent a crisp deliverable ("return a summary of X, max N tokens"); review the merge points.

## 6. Harness loops — the frontier and its risk

A **harness loop** (Ronacher, *The Coming Loop*, June 2026) is an outer system that decides when agent work should continue, restart, or escalate — task queues of coding jobs, overnight runs, multi-machine fleets. Codex cloud tasks and Copilot's coding agent (ticket → PR) are early mainstream forms.

Why it's coming: competitive pressure (weeks of work in days) makes loops "likely inevitable." Why it's dangerous: the documented risks are overly defensive code, loss of architectural coherence, high token costs, and **shipping code no human comprehends**. Ronacher's own position — the builder of a harness — is unease: comprehension debt compounds silently.

Team policy implication: loops are an L3 trust-level construct (Module 02). Everything a loop produces enters through the same PR gates as an external contributor's code, and loop throughput must never be allowed to outrun review capacity — if reviewers can't keep up, throttle the loop, don't skim the reviews.

## 7. Configuration audit checklist

- [ ] CLAUDE.md/AGENTS.md exists, is < 1–2 pages, and is in git
- [ ] Recurring procedures encoded as skills, not chat lore
- [ ] MCP servers: each one justified, vetted, minimal scopes
- [ ] No production credentials reachable by any agent
- [ ] Destructive commands require approval; safe ones allowlisted
- [ ] Lint/test enforcement is hooked, not prompted
- [ ] Subagent roles have minimal tool sets
- [ ] Autonomous/loop output goes through full PR review, no exceptions

---

## Exercises

1. Diagram the agent loop for the harness you use, labeling where CLAUDE.md, MCP tools, hooks, and permissions each plug in.
2. Audit your current setup against §7. Fix the two worst findings.
3. Pick one rule from your CLAUDE.md the agent has violated. Implement it as a hook and delete the markdown rule.
