# Agentic Engineering Curriculum

**From Vibe Coding to Disciplined Agentic Engineering — a modular training program**

Maintained by the SADC Data Team (SADCAIVibe). This curriculum teaches how to build software with AI coding agents — Claude Code / Cowork, OpenAI Codex, Cursor, and related harnesses — in a way that is productive *and* production-worthy.

## Who this is for

Engineers, data engineers, and technical staff who will use agentic tools daily. No prior agent experience is assumed, but basic software engineering literacy is.

## The core thesis

> Vibe coding is a *mode*, not a methodology. Professional work with AI agents is **agentic engineering**: the human directs, constrains, and reviews; the agent executes. The skill that matters most is no longer typing code — it is **specification, context engineering, and verification**.

## Modules

| # | Module | What you learn |
|---|--------|----------------|
| 01 | [Vibe Coding: Foundations & Evidence](01-vibe-coding-foundations.md) | Where the term came from, what the research actually shows, and why the industry split the term into "vibe coding" vs "agentic engineering" |
| 02 | [The Agentic Engineering Discipline](02-agentic-engineering.md) | The operating model: spec → plan → execute → verify; progressive trust; when vibe coding is fine and when it is forbidden |
| 03 | [Context Engineering](03-context-engineering.md) | The context window as your scarcest resource: CLAUDE.md / AGENTS.md, compaction, memory, skills, subagents |
| 04 | [Agent Configuration & Harness Engineering](04-agent-configuration-harnesses.md) | How harnesses work (the agent loop), configuring tools, MCP, permissions, hooks, subagents, and harness loops |
| 05 | [The Tool Landscape](05-tool-landscape.md) | Claude Code, Cowork, Codex, Cursor, Copilot, app builders, minimal harnesses (Pi/OpenClaw) — what each is for |
| 06 | [Safety, Security & Review Gates](06-safety-review-gates.md) | What goes wrong (insecure code, slopsquatting, incidents) and the gates that prevent it |
| 07 | [Workflows Playbook](07-workflows-playbook.md) | Concrete day-to-day workflows, prompt patterns, checklists, and exercises |
| 08 | [The Agentic File System (Reference)](08-agentic-files-reference.md) | Complete catalog of agent-facing files: AGENTS.md dialects (CLAUDE.md, GEMINI.md, Cursor rules, Copilot instructions), SKILL.md, subagents, commands, memory files, llms.txt — and the single-source-of-truth strategy |

## Suggested teaching order

Modules 01–02 are the conceptual foundation (one session). Modules 03–04 are the technical core — Context Engineering and Agent Configuration — and deserve the most classroom time. Module 05 is reference material. Modules 06–07 are hands-on and should be paired with live exercises.

## Companion document

`vibe-coding-research.md` — the full research paper this curriculum is built on (industry data, studies, incidents, sources). Modules cite it; read it for depth.

## Terminology used throughout

- **Vibe coding** — prompting an LLM and accepting output without reading/reviewing the code (Karpathy, Feb 2025). Legitimate for prototypes and throwaway work only.
- **Agentic engineering** — AI writes most of the code, but under human direction, with review, tests, and gates. The professional mode.
- **Harness** — the software around the model: the loop that feeds it context, exposes tools, executes its actions, and decides when to continue or stop (Claude Code, Codex CLI, Pi are harnesses).
- **Context engineering** — deliberately curating what enters the model's context window: instructions, files, tool outputs, memory.
- **Agent configuration** — the repo- and org-level setup (CLAUDE.md/AGENTS.md, skills, MCP servers, permissions, hooks) that makes agents behave consistently.
