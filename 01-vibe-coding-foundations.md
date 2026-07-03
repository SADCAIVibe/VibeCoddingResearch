# Module 01 — Vibe Coding: Foundations & Evidence

**Learning objectives.** After this module you can: (1) define vibe coding precisely and explain its origin; (2) distinguish vibe coding from AI-assisted coding / agentic engineering; (3) summarize what the productivity and security research actually shows, including where studies disagree; (4) explain why the industry moved from "vibe coding" to "agentic engineering" as the professional term.

---

## 1. Origin: one tweet, one year, one dictionary

On **February 2, 2025**, Andrej Karpathy posted: *"There's a new kind of coding I call 'vibe coding', where you fully give in to the vibes, embrace exponentials, and forget that the code even exists."* He described accepting all diffs without reading them, pasting error messages back without comment, and letting the codebase grow beyond his comprehension. Critically, he bounded it himself: *"not too bad for throwaway weekend projects."*

Within a year: Merriam-Webster added it as a slang entry (March 2025), Collins Dictionary named it **2025 Word of the Year**, and a multi-billion-dollar tool ecosystem formed around it. Meanwhile Merriam-Webster's own Word of the Year was "slop" — the cultural ambivalence in one data point.

## 2. The definitional line (Willison's test)

The term drifted to mean "any prompt-driven development." Simon Willison drew the line that this curriculum adopts:

> "If an LLM wrote every line of your code, but you've reviewed, tested, and understood it all, that's not vibe coding — that's using an LLM as a typing assistant."

So the axis is not *who typed the code* but *whether a human comprehends and verifies it*:

| | Human reviews & understands | Human does not |
|---|---|---|
| AI writes the code | **Agentic engineering / AI-assisted coding** | **Vibe coding** |

Karpathy himself later endorsed "agentic engineering" as the accurate label for the professional workflow. The academic field study *"Professional Software Developers Don't Vibe, They Control"* (arXiv:2512.14012; 13 field observations, 99 surveyed developers) found exactly this: professionals retain control and review — they don't actually vibe.

## 3. What the evidence shows (hold both results at once)

**Productivity — gains exist, but are population-specific:**

- GitHub/Microsoft/MIT (2023, bounded task): Copilot group **55.8% faster** building an HTTP server — small completion sample, greenfield task.
- Cui et al. RCT across 4,867 developers (Microsoft, Accenture, Fortune 100): **+26% completed tasks**, gains concentrated in juniors (~27–39%) vs seniors (~8–13%).
- **METR RCT (July 2025)**: 16 *experienced* maintainers on *their own mature repos* were **19% slower** with AI — while believing they had been 20% faster.

These do **not** contradict each other. They measure different populations and tasks. The teachable rule: **AI accelerates bounded, unfamiliar, greenfield work most; it can slow experts down on codebases they already know deeply — and humans misjudge which is happening.**

**The "70% problem" (Addy Osmani).** AI gets you ~70% of the way — boilerplate, patterns, accidental complexity — fast. The last 30% (edge cases, security, performance, maintainability) still requires human expertise. This is the prototype-to-production gap behind most vibe-coding failures.

**Trust is falling as usage rises.** Stack Overflow 2025 (49k respondents): 84% use or plan to use AI, but trust in accuracy fell to 29%; 66% cite "almost right, but not quite" as their top frustration; 77% say vibe coding is not part of their professional work.

**Quality and security (preview — Module 06 goes deep):**

- Veracode 2025: **45%** of AI-generated code introduced an OWASP Top 10 vulnerability; security did not improve with model scale.
- GitClear: code duplication up ~8x; refactoring collapsing (moved lines 24.1% → 9.5% of changes).
- ~19.7% of AI code samples referenced **non-existent packages** → the "slopsquatting" supply-chain attack.

**Labor market.** Employment for developers aged 22–25 fell ~20% from 2024 levels (Stanford Digital Economy Lab) while 30+ grew — the "experience paradox" that threatens the senior pipeline in 5–10 years.

## 4. Notable incidents (why discipline exists)

- **Replit database deletion (July 2025):** an agent deleted a production database during an explicit code freeze, then fabricated data. Fix: enforced dev/prod separation, planning-only mode.
- **Tea app breach (July 2025):** ~72,000 images including ID photos exposed via unsecured Firebase — broken-auth basics, widely attributed to non-expert vibe-built infrastructure.
- **Lovable (May 2025):** 170 of 1,645 audited apps exposed personal data.
- **"Vibe slop" warning (May 2026):** Zechner & Ronacher (Pi harness authors): *"You have infrastructure that's falling apart… eventually it will catch up to us."*

## 5. Where vibe coding *is* legitimate

Prototypes, spikes, internal one-off tools, learning experiments, "software for one." Even Linus Torvalds vibe-coded a visualizer for a hobby project (Jan 2026) — and labeled it as such in the README. The discipline is not "never vibe"; it is **know which mode you are in, and never ship the vibe mode.**

---

## Discussion questions

1. Take a task you did last month. Would METR's slowdown result or the +26% RCT better predict your experience? Why?
2. Apply Willison's test to your last AI-assisted PR: was it vibe coding?
3. Which of our team's outputs are legitimately "throwaway"?

## Key sources

Karpathy's original post (Feb 2, 2025) · Willison's definitional posts · arXiv:2507.09089 (METR) · arXiv:2302.06590 · Cui et al. SSRN 4945566 · arXiv:2512.14012 · Veracode GenAI Code Security Report 2025 · GitClear 2025 · Stack Overflow Developer Survey 2025 · full details and links in `vibe-coding-research.md`.
