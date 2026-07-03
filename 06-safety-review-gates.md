# Module 06 — Safety, Security & Review Gates

**Learning objectives.** After this module you can: (1) name the empirically documented failure modes of AI-generated code; (2) run the AI-aware code review checklist; (3) design the CI/CD gate set for agent-produced code; (4) explain slopsquatting and how to defend against it.

---

## 1. The threat picture (data, not vibes)

**Insecure generation is the norm, not the exception.** Veracode 2025 (100+ LLMs, 80 tasks, 4 languages): **45%** of AI-generated code introduced a detectable OWASP Top 10 vulnerability. 86% of samples failed to defend against XSS (CWE-80); 88% vulnerable to log injection (CWE-117); Java worst at ~72% failure. Crucially: **security did not improve with model size or recency** — you cannot wait for the models to fix this; only reasoning-heavy models showed gains (GPT-5 Mini, 72% pass rate). Veracode's CTO tied it to vibe coding directly: unreviewed generation "effectively leaves secure coding decisions to LLMs."

**AI-heavy PRs carry more defects.** CodeRabbit (470 GitHub PRs, Dec 2025): AI co-authored code had ~1.7x more major issues and 2.74x higher security-vulnerability rates. Apiiro: 322% more privilege-escalation paths; by June 2025 AI code added 10,000+ security findings monthly (10x Dec 2024).

**Structural quality is eroding.** GitClear (211M changed lines): 5+-line duplicated blocks up **8x** in 2024; refactored ("moved") lines collapsed 24.1%→9.5%; copy-paste exceeded refactoring for the first time. DORA: block-level quality +3.4% but delivery stability −7.2% — large AI changes destabilize.

**Vendor-bias caveat:** Veracode, GitClear, CodeRabbit, and Apiiro all sell tools that benefit from emphasizing AI risk. Their methods are large-scale and generally sound, but quote them with that framing in mind.

## 2. Slopsquatting: the supply-chain attack born from vibe coding

USENIX Security 2025 ("We Have a Package for You!", 576k samples, 16 LLMs): **19.7%** of generated samples referenced **non-existent packages**. Open-source models hallucinated at 21.7% vs 5.2% commercial; 43% of hallucinated names recurred across identical prompts — making them *predictable*. Attackers register those names with malware ("slopsquatting"). One demo package, `huggingface-cli`, drew 30,000+ downloads in three months.

**Defense:** never install a dependency an agent added without verifying it exists, is the package you think it is, and is maintained — mechanically: software composition analysis (SCA) in CI, lockfiles, private registry allowlists, and a hook that flags any new dependency in a diff for human confirmation.

## 3. The AI-aware review checklist

For any agent-produced diff, beyond normal review:

- [ ] **Do I understand every line?** If not: ask the agent to explain, simplify, or rewrite — or write it yourself. Comprehension is the merge criterion.
- [ ] **Dependencies:** any new packages? Verify each (exists, right name, maintained, needed).
- [ ] **Scope:** does the diff touch anything the spec didn't require? Agents love drive-by edits — reject them into separate PRs.
- [ ] **Duplication:** did it copy-paste where it should have reused? (The 8x problem is made of small approvals.)
- [ ] **Security basics:** input validation, output encoding, parameterized queries, no secrets in code, authz on every new endpoint, no over-logging of user data (log injection is an 88%-failure class).
- [ ] **Error handling:** real handling vs swallowed exceptions / defensive try-except wallpaper (a documented loop-agent smell).
- [ ] **Tests:** do they test behavior, or mirror the implementation? Did the agent weaken/delete a failing test to "pass"?
- [ ] **⛔ zones** (auth, payments, crypto, personal data, prod infra, migrations): senior line-by-line review, no exceptions.

## 4. The pipeline gate set

Layered, mechanical, non-negotiable — prompts are not gates (Replit lesson):

1. **Pre-commit (hooks):** format, lint, unit tests, secret scanning.
2. **CI:** full tests, **SAST** (static security analysis), **SCA** (dependency/slopsquatting defense), coverage floor.
3. **PR:** AI-assisted PRs labeled as such (heightened scrutiny is evidence-based, not stigma); size limit (~400 lines — DORA stability); human approval required, and the *prompter cannot be the sole reviewer* of high-risk changes.
4. **Environment:** enforced dev/prod separation; agents never hold prod credentials; destructive ops behind approval; DAST/staging checks before deploy.
5. **Post-merge telemetry:** track churn, post-merge fix rate, security findings *per task type* — this data drives the progressive-trust promotions/demotions of Module 02.

Trigger rule: if fix rates or findings climb materially for a task type (think Apiiro's 10x), demote that task type on the trust ladder and tighten gates. The gates are a control loop, not a static wall.

## 5. Organizational risks beyond code

- **Comprehension debt / deskilling:** teams that only review gradually lose the ability to write and eventually to *judge*. Countermeasures: no-AI katas, rotating deep-dive ownership of critical modules, juniors deliberately kept writing code at L1.
- **Incident attribution honesty:** the Tea breach class (unsecured Firebase, hardcoded keys) also happened to expert teams pre-AI. The lesson is not "AI causes breaches" but "AI lets people without security instincts ship to production" — the gate set, not the tool ban, is the fix.
- **Legal/IP:** AI-generated vulnerabilities have no clear human author; training-data copyright remains unsettled. Keep provenance: label AI-heavy commits/PRs.

---

## Exercises

1. Take a real merged AI-assisted PR and re-review it against §3. Record findings honestly.
2. Ask an agent (in a sandbox) to add "a library for X" for three obscure X's. Check every suggested package name against the registry. Count hallucinations.
3. Map your team's current pipeline against §4. Which of the five layers is weakest? Write the ticket to fix it.
