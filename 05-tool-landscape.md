# Module 05 — The Tool Landscape (as of mid-2026)

**Learning objectives.** After this module you can: (1) place any tool on the autonomy spectrum; (2) describe the major tools' distinguishing features and pick the right one per task; (3) explain why tool choice matters less than the discipline applied through it.

> Reference module — facts here go stale fastest. Verify valuations/figures before quoting externally; details and sources in `vibe-coding-research.md`.

---

## 1. The autonomy spectrum

```
autocomplete → chat assistant → IDE agent (multi-file) → CLI/desktop agent → autonomous ticket→PR agent → harness loops
(Copilot      (any chat        (Cursor Composer,        (Claude Code,      (Codex cloud, Devin,          (queues, fleets,
 classic)      LLM)             Windsurf Cascade)        Codex CLI, Pi)     Copilot coding agent)          overnight runs)
```

Human involvement decreases left → right; required review rigor therefore **increases** left → right.

## 2. The tools

**Claude Code (Anthropic).** Terminal-first harness; the reference implementation of the practices in Modules 03–04: CLAUDE.md, plan mode, skills, subagents, hooks, MCP. $500M+ run-rate within months of May 2025 launch. Strengths: control, configurability, deep-repo work, agentic model quality (Claude Sonnet/Opus families widely regarded as strongest for agentic coding).

**Claude Cowork (Anthropic).** Claude Code's engine for non-developer knowledge work — desktop app, research preview from Jan 2026. Local file/folder access, connectors (Gmail, Slack, Jira, …), plugins bundling skills+connectors+subagents, Projects for persistent context (Mar 2026). Relevance to us: the same discipline (context engineering, review gates) applies to data/analysis/document work, and it's the vehicle for teaching non-developers agentic work.

**OpenAI Codex.** Open-source Rust CLI (67k+ GitHub stars) + desktop app + IDE extension + cloud sandboxes; runs on GPT-5.5 (Apr 2026, agentic-first training); ~4M weekly developers. `/plan`, `/exec`, `/review` structured loop; GA subagent manager/worker orchestration; parallel cloud tasks in worktrees. Reads AGENTS.md (32 KiB default cap — silent truncation). Strengths: parallel cloud delegation, ticket→PR autonomy.

**Cursor (Anysphere).** VS Code fork; the commercial phenomenon of the era — $100M→$2B ARR (Jan 2025→Feb 2026), $29.3B valuation (Nov 2025), ~$50B round reported 2026, 1M+ paying customers, ~70% of Fortune 1000. Tab autocomplete + Composer agent + proprietary Composer model (Nov 2025); acquired Graphite (code review) Dec 2025. Strength: the lowest-friction IDE-native agent experience.

**GitHub Copilot.** The incumbent distribution channel: 20M lifetime users, ~90% of Fortune 100, ~80% of new GitHub developers use it in week one. Agent Mode + MCP (Feb 2025); coding agent authored 1M+ PRs May–Sep 2025; Agent HQ (Oct 2025) unifies agents from Anthropic, OpenAI, Google, Cognition, xAI. Strength: GitHub-native workflow integration and enterprise reach.

**Cognition (Devin + Windsurf).** Devin — "the first AI software engineer," ticket-level autonomy; $1M→$73M ARR (Sep 2024→Jun 2025); acquired Windsurf July 2025 (Cascade multi-file agent); $10.2B valuation (Sep 2025), ~$25B raise reported May 2026 at $492M run-rate. Strength: full-task delegation; caution: highest review burden — treat output like an unknown contractor's.

**App builders — Lovable, Replit, Bolt.new, v0.** Prompt→deployed-app tier; the purest "vibe coding as product." Lovable $100M ARR in ~8 months, $6.6B valuation (Dec 2025); Replit $100M+ ARR, $3B (Sep 2025); Bolt ~$40M ARR in ~5 months; v0 ~4M users. Use for prototypes/demos/internal tools. Caution: this tier produced the security incidents of Module 01 §4 (Lovable data exposure, Replit deletion, Tea-style Firebase failures).

**Minimal harnesses — Pi (Zechner & Ronacher) / OpenClaw.** <1,000-token system prompt, four tools, self-extending. Pedagogically valuable: strips the harness to its loop so you can see exactly what Modules 03–04 configure. Also the source of the "vibe slop" critique — the people building the sharpest tools are the loudest about discipline.

**Also on the map:** Aider (open-source CLI pioneer), Google Antigravity (what Torvalds used), Gemini CLI, Zed, Amp, Base44.

## 3. Choosing (team defaults)

| Task | Default tool |
|---|---|
| Deep work in an existing repo | Claude Code (or Cursor if IDE-bound) |
| Parallel independent tasks / ticket→PR | Codex cloud / Copilot coding agent — full PR gates |
| Data analysis, documents, ops, non-dev work | Cowork |
| Throwaway prototype / demo | App builder or vibe-mode session — L0, never ships |
| Learning how agents work | Pi or reading Codex CLI source |

**"Vibe valuation" caveat (The Economist):** the sector trades at 20–50x ARR on largely self-reported figures. Tool choice should follow workflow fit and your security review — never vendor momentum.

## 4. The portable insight

Tools converge: everything reads AGENTS.md-style instructions, everything speaks MCP, everything has plan modes and subagents. **Your skills in spec, context engineering, and verification transfer across all of them; loyalty to any single tool does not pay.** Train the discipline, not the product.

---

## Exercises

1. Map every tool the team currently uses onto the autonomy spectrum, and check each is gated at the right trust level (Module 02 §3).
2. Run the same small feature through Claude Code and Codex CLI. Compare plan quality, diff size, and your review time.
3. Read Pi's system prompt (open source). List which Claude Code/Codex features it lacks and how its extension system substitutes.
