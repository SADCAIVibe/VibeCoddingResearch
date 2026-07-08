# Q&A Cheat Sheet — Agentic Environment 101 (presenter-only)

Prepared answers for the questions most likely to come up. Keep answers under a minute; point to curriculum modules for depth.

**"What's the difference between AGENTS.md and CLAUDE.md?"**
Same job, different reader. AGENTS.md is the open standard (Linux Foundation, read by 30+ tools: Codex, Cursor, Copilot, Gemini CLI…); CLAUDE.md is Claude Code's native equivalent. Content rules are identical. If we standardize on one, a one-line CLAUDE.md can just say "read AGENTS.md." Practical caveat: Codex silently truncates AGENTS.md past 32 KiB — another reason to stay small.

**"Why not put everything in AGENTS.md instead of skills?"**
Cost and attention. AGENTS.md is paid for on every turn of every session; oversized files get half-ignored by the model. Skills load only when the task matches, so context stays lean. Rule: always relevant → AGENTS.md; sometimes → skill; once → prompt.

**"How does the agent 'decide' to use a skill? Can I force it?"**
Only skill names + descriptions are preloaded; when your request matches a description, the body loads. You can also invoke a skill explicitly by name. If a skill isn't firing, the fix is almost always a sharper description (what it does AND when to use it — and when not).

**"Is MCP safe? What if the server is malicious?"**
Treat servers like dependencies: official sources, pinned versions, minimal scopes, read-only by default. Real documented risks: prompt injection via tool output and over-broad scopes enabling data exfiltration. That's why we vet servers centrally and default to read-only.

**"Can the agent leak our data through MCP?"**
The attack chain is: untrusted content enters context → injected instructions → agent calls a tool that sends data out. Mitigations: restrict which tools are connected per task, restrict network egress, treat all tool output as untrusted input. This is also why "connect everything" is an anti-pattern.

**"Does this replace code review?"**
The opposite — review matters more. Veracode: 45% of AI-generated code has an OWASP Top 10 flaw; CodeRabbit found ~1.7x more major issues in AI co-authored PRs. AI moved the effort from writing to verifying; review gates are where the productivity gain becomes real.

**"Will this make us faster? I heard AI slows people down."**
Both results are real. Bounded/unfamiliar/greenfield tasks: big gains (+26% in a 4,867-dev RCT, juniors most). Experts on their own mature code: METR measured 19% *slower* — while participants believed they were faster. Lesson: measure, don't trust the feeling; pick tasks where agents help.

**"Who maintains AGENTS.md and the skills? Won't this rot?"**
Same as code: it lives in git, changes go through PR, and we prune quarterly. Deletion test: if removing a line changes nothing, it was noise. Rules the agent keeps breaking get promoted to hooks/CI — mechanical beats prompted.

**"Can I write my own skill today?"**
Yes — a folder with a SKILL.md, two required fields (name, description), procedure in the body. Start with a procedure you explain to colleagues repeatedly. skill-creator tooling exists in Claude Code/Cowork to scaffold it.

**"What about non-coding work — does any of this apply?"**
All of it. Cowork brings the same engine to documents, data analysis, and ops: same skills format, same MCP connectors, same discipline. That's a later session in the series.

**"Isn't this all vibe coding with extra steps?"**
Willison's test: if you review, test, and understand what ships, it's not vibe coding. Today's config layer is exactly what makes controlled agent work cheap enough to be the default. Vibe mode stays legal for throwaway prototypes — and only there.

**"There seem to be a dozen of these files — CLAUDE.md, GEMINI.md, cursor rules… do we need them all?"**
No. Categorize by *when* a file enters context: instructions (always), capabilities (on trigger), working memory (per task), human docs, web-facing. For instructions, write one canonical AGENTS.md; other tools either read it natively or get a one-line pointer (@AGENTS.md import / symlink). Add tool-native files only for features AGENTS.md can't express (e.g. Cursor's glob-scoped rules). Full catalog: module 08.

**"What's the difference between a skill, a slash command, and a subagent?"**
Same procedure, different trigger owner: a skill fires when the *agent* decides it's relevant; a command fires when a *human* types /name; a subagent is *delegated to* mid-task with its own isolated context and tool set. Choose by who should pull the trigger.

**If a question goes deep or off-scope:** "Good one — that's exactly module 0X territory; let's take it there / after the session." (03 = context engineering, 04 = harness & config, 06 = security.)
