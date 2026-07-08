const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const FA = require("react-icons/fa");

const C = {
  dark: "05343C", primary: "028090", mid: "00A896", accent: "02C39A",
  ink: "1F2D31", muted: "5F7176", tint: "EDF6F6", tint2: "DDF0EE",
  white: "FFFFFF", codeBg: "072E34", codeText: "CDEDE8", codeAccent: "6FE3C9",
  bad: "A9443F", badTint: "F9EFEE", ice: "CDE9E4"
};
const HEAD = "Cambria", BODY = "Calibri";
const mkShadow = () => ({ type: "outer", color: "000000", blur: 7, offset: 2, angle: 45, opacity: 0.14 });

function renderIconSvg(Icon, color, size) {
  return ReactDOMServer.renderToStaticMarkup(React.createElement(Icon, { color, size: String(size) }));
}
async function iconPng(Icon, hex) {
  const svg = renderIconSvg(Icon, "#" + hex, 256);
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

async function main() {
  const p = new pptxgen();
  p.layout = "LAYOUT_16x9";
  p.author = "SADC Data Team";
  p.title = "Working in the Agentic Environment";

  const icons = {};
  const load = async (k, Icon, hex) => { icons[k] = await iconPng(Icon, hex); };
  await load("clock", FA.FaRegClock, "FFFFFF");
  await load("desktop", FA.FaDesktop, "FFFFFF");
  await load("comments", FA.FaComments, "FFFFFF");
  await load("book", FA.FaBookOpen, "FFFFFF");
  await load("bolt", FA.FaBolt, "FFFFFF");
  await load("plug", FA.FaPlug, "FFFFFF");
  await load("shield", FA.FaShieldAlt, "FFFFFF");
  await load("check", FA.FaCheck, "028090");
  await load("times", FA.FaTimes, "A9443F");
  await load("tools", FA.FaTools, "FFFFFF");
  await load("db", FA.FaDatabase, "FFFFFF");
  await load("file", FA.FaFileAlt, "FFFFFF");
  await load("magic", FA.FaMagic, "FFFFFF");
  await load("sync", FA.FaSyncAlt, "FFFFFF");
  await load("eye", FA.FaEye, "FFFFFF");
  await load("tasks", FA.FaTasks, "FFFFFF");
  await load("globe", FA.FaGlobe, "FFFFFF");
  await load("brain", FA.FaRegStickyNote, "FFFFFF");

  const iconCircle = (slide, key, x, y, d, bg) => {
    slide.addShape(p.shapes.OVAL, { x, y, w: d, h: d, fill: { color: bg } });
    const pad = d * 0.27;
    slide.addImage({ data: icons[key], x: x + pad, y: y + pad, w: d - 2 * pad, h: d - 2 * pad });
  };
  const title = (slide, text) => {
    slide.addText(text, { x: 0.5, y: 0.28, w: 9, h: 0.6, fontFace: HEAD, fontSize: 28, bold: true, color: C.dark, margin: 0 });
  };
  const bullets = (arr) => arr.map((t, i) => ({ text: t, options: { bullet: { code: "2022", indent: 12 }, breakLine: true, paraSpaceAfter: i === arr.length - 1 ? 0 : 8 } }));

  // ---------- S1 TITLE (dark) ----------
  {
    const s = p.addSlide();
    s.background = { color: C.dark };
    s.addShape(p.shapes.OVAL, { x: 7.4, y: -1.6, w: 4.4, h: 4.4, fill: { color: C.primary, transparency: 78 } });
    s.addShape(p.shapes.OVAL, { x: -1.4, y: 3.9, w: 3.6, h: 3.6, fill: { color: C.mid, transparency: 82 } });
    s.addText("SADC DATA TEAM  ·  EDUCATION SERIES  ·  SESSION 01", { x: 0.7, y: 1.0, w: 8.6, h: 0.4, fontFace: BODY, fontSize: 12, bold: true, color: C.accent, charSpacing: 3, margin: 0 });
    s.addText("Working in the Agentic Environment", { x: 0.7, y: 1.5, w: 8.8, h: 1.5, fontFace: HEAD, fontSize: 40, bold: true, color: C.white, margin: 0 });
    s.addText("AGENTS.md  ·  SKILL.md  ·  MCP — what they are, why they exist, and how we use them", { x: 0.7, y: 3.0, w: 8.4, h: 0.6, fontFace: BODY, fontSize: 16, color: C.ice, margin: 0 });
    s.addText([
      { text: "Umutcan Apaydın · SADC Data Team", options: { breakLine: true } },
      { text: "20 min lecture · 10 min live demo · 15 min Q&A", options: {} }
    ], { x: 0.7, y: 4.5, w: 6.5, h: 0.7, fontFace: BODY, fontSize: 12, color: "8FB6B0", margin: 0 });
    s.addNotes("Welcome. One sentence framing: our team already uses agents daily; today we make the invisible config layer visible. Session format: ~20 lecture, 10 demo on General Pipeline, 15 Q&A.");
  }

  // ---------- S2 SESSION FORMAT ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "How today works");
    const cards = [
      { icon: "clock", big: "20 min", label: "Lecture", desc: "The agentic environment: AGENTS.md, skills, MCP" },
      { icon: "desktop", big: "10 min", label: "Live demo", desc: "All three, live on our General Pipeline repo" },
      { icon: "comments", big: "15 min", label: "Q&A", desc: "Bring the questions from your own daily agent use" }
    ];
    cards.forEach((c, i) => {
      const x = 0.5 + i * 3.1;
      s.addShape(p.shapes.ROUNDED_RECTANGLE, { x, y: 1.25, w: 2.9, h: 2.9, rectRadius: 0.08, fill: { color: C.tint }, shadow: mkShadow() });
      iconCircle(s, c.icon, x + 1.13, 1.55, 0.64, C.primary);
      s.addText(c.big, { x, y: 2.3, w: 2.9, h: 0.65, align: "center", fontFace: HEAD, fontSize: 32, bold: true, color: C.primary, margin: 0 });
      s.addText(c.label, { x, y: 2.95, w: 2.9, h: 0.35, align: "center", fontFace: BODY, fontSize: 14, bold: true, color: C.ink, margin: 0 });
      s.addText(c.desc, { x: x + 0.25, y: 3.3, w: 2.4, h: 0.75, align: "center", fontFace: BODY, fontSize: 11, color: C.muted, margin: 0 });
    });
    s.addText([
      { text: "Goal: ", options: { bold: true, color: C.primary } },
      { text: "after this session you can open any agentic repo, understand what its AGENTS.md, skills and MCP servers are doing — and start configuring your own.", options: { color: C.ink } }
    ], { x: 0.5, y: 4.55, w: 9, h: 0.7, fontFace: BODY, fontSize: 14, italic: true, margin: 0 });
    s.addNotes("Set expectations. Encourage interrupting with short questions; park long ones for Q&A.");
  }

  // ---------- S3 AGENT LOOP ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "An agent is a model in a loop");
    s.addText(bullets([
      "The model itself only reads and writes text — it cannot touch files, run commands, or call APIs",
      "The harness (Claude Code, Codex CLI, Cursor) runs the loop: it assembles context, executes the model's tool calls, and feeds results back",
      "Most of the quality difference you feel between tools is harness design, not model intelligence"
    ]), { x: 0.5, y: 1.25, w: 3.7, h: 3.2, fontFace: BODY, fontSize: 13.5, color: C.ink, margin: 0 });
    // loop diagram
    const box = (x, y, txt, num) => {
      s.addShape(p.shapes.ROUNDED_RECTANGLE, { x, y, w: 2.1, h: 0.85, rectRadius: 0.07, fill: { color: C.tint2 }, shadow: mkShadow() });
      s.addText([
        { text: num + "  ", options: { bold: true, color: C.primary, fontSize: 14 } },
        { text: txt, options: { color: C.ink, fontSize: 12 } }
      ], { x: x + 0.1, y, w: 1.95, h: 0.85, fontFace: BODY, valign: "middle", margin: 0 });
    };
    box(4.65, 1.45, "Assemble context", "1");
    box(7.35, 1.45, "Model decides", "2");
    box(7.35, 3.35, "Harness runs tools", "3");
    box(4.65, 3.35, "Results appended", "4");
    const arr = (x, y, w, h, flip) => s.addShape(p.shapes.LINE, { x, y, w, h, flipH: !!flip, line: { color: C.primary, width: 2.5, endArrowType: "triangle" } });
    arr(6.8, 1.88, 0.5, 0);            // 1 -> 2
    arr(8.4, 2.35, 0, 0.95);           // 2 -> 3
    arr(6.8, 3.78, 0.5, 0, true);      // 3 -> 4 (leftwards)
    s.addShape(p.shapes.LINE, { x: 5.7, y: 2.35, w: 0, h: 0.95, flipV: true, line: { color: C.primary, width: 2.5, endArrowType: "triangle" } }); // 4 -> 1 upward
    s.addText("Everything in this session configures a part of this loop.", { x: 4.65, y: 4.45, w: 4.85, h: 0.4, fontFace: BODY, fontSize: 12, italic: true, color: C.muted, margin: 0 });
    s.addNotes("READ-ALOUD: Let's demystify the word agent. The model is a function from text to text — it cannot open a file, run a test, or call an API. Everything that looks like action comes from the harness: the program that assembles what the model sees, executes the tool calls it proposes, and feeds results back, in a loop, until the task is done. Claude Code, Codex CLI and Cursor are all harnesses around comparable models — which is why much of the quality difference you feel between tools is harness design, not raw model intelligence. Armin Ronacher — Flask's creator, who built the minimal Pi harness with under a thousand tokens of system prompt and four tools — makes exactly this point: the loop is simple; the engineering is in what you put around it. Everything in today's session configures a part of this loop.");
  }

  // ---------- S4 THE FOUR CONFIG LAYERS ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "The agentic environment: four things you configure");
    const cards = [
      { icon: "book", h: "AGENTS.md / CLAUDE.md", d: "Persistent instructions — auto-loaded at the start of every session" },
      { icon: "bolt", h: "Skills (SKILL.md)", d: "Team procedures loaded on demand, only when the task matches" },
      { icon: "plug", h: "MCP servers", d: "The standard plug for external systems: databases, Jira, Slack, APIs" },
      { icon: "shield", h: "Permissions & hooks", d: "Mechanical guardrails: what the agent may read, run, and touch" }
    ];
    cards.forEach((c, i) => {
      const x = 0.5 + (i % 2) * 4.65, y = 1.2 + Math.floor(i / 2) * 1.75;
      s.addShape(p.shapes.ROUNDED_RECTANGLE, { x, y, w: 4.35, h: 1.5, rectRadius: 0.07, fill: { color: C.tint }, shadow: mkShadow() });
      iconCircle(s, c.icon, x + 0.22, y + 0.44, 0.6, C.primary);
      s.addText(c.h, { x: x + 1.0, y: y + 0.18, w: 3.25, h: 0.4, fontFace: BODY, fontSize: 14.5, bold: true, color: C.dark, margin: 0 });
      s.addText(c.d, { x: x + 1.0, y: y + 0.58, w: 3.2, h: 0.8, fontFace: BODY, fontSize: 11.5, color: C.muted, margin: 0 });
    });
    s.addText("Together these form the “agentic environment” — the configuration layer around the model. The next 15 minutes walk through each.", { x: 0.5, y: 4.85, w: 9, h: 0.5, fontFace: BODY, fontSize: 12.5, italic: true, color: C.primary, margin: 0 });
    s.addNotes("This is the lecture map. Today: deep on the first three; permissions/hooks get one slide and a full future session.");
  }

  // ---------- S5 TWO MODES ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "Two modes of working");
    // vibe card
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 1.2, w: 4.35, h: 2.75, rectRadius: 0.07, fill: { color: C.badTint }, shadow: mkShadow() });
    s.addText("Vibe coding", { x: 0.8, y: 1.4, w: 3.8, h: 0.4, fontFace: HEAD, fontSize: 18, bold: true, color: C.bad, margin: 0 });
    s.addText(bullets([
      "Prompt → accept → don't read the code",
      "Fine for prototypes, spikes, throwaway tools",
      "Never ships to production — no exceptions"
    ]), { x: 0.8, y: 1.9, w: 3.8, h: 1.9, valign: "top", fontFace: BODY, fontSize: 13, color: C.ink, margin: 0 });
    // agentic card
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 5.15, y: 1.2, w: 4.35, h: 2.75, rectRadius: 0.07, fill: { color: C.tint2 }, shadow: mkShadow() });
    s.addText("Agentic engineering", { x: 5.45, y: 1.4, w: 3.8, h: 0.4, fontFace: HEAD, fontSize: 18, bold: true, color: C.primary, margin: 0 });
    s.addText(bullets([
      "Spec → plan → execute → verify",
      "A human reads and understands every diff that ships",
      "Our professional default — the agent writes, we control"
    ]), { x: 5.45, y: 1.9, w: 3.8, h: 1.9, valign: "top", fontFace: BODY, fontSize: 13, color: C.ink, margin: 0 });
    s.addText([
      { text: "“If an LLM wrote every line of your code, but you've reviewed, tested, and understood it all — that's not vibe coding.”", options: { italic: true, color: C.dark } },
      { text: "  — Simon Willison", options: { color: C.muted } }
    ], { x: 0.5, y: 4.35, w: 9, h: 0.8, fontFace: BODY, fontSize: 14, align: "center", margin: 0 });
    s.addNotes("30-second framing, not the topic of today — full 'discipline' session exists in the curriculum (modules 01-02). Point: config we teach today is what makes the right column cheap.");
  }

  // ---------- S5b EVIDENCE ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "What the research actually shows");
    const stats = [
      { n: "+26%", d: "completed tasks in an RCT across 4,867 developers — gains biggest for juniors (Cui et al., 2025)", good: true },
      { n: "−19%", d: "experienced devs on their own mature repos were SLOWER — while believing they were 20% faster (METR RCT, 2025)", good: false },
      { n: "55.8%", d: "faster on a bounded greenfield task with Copilot (Peng et al., 2023 — small completion sample)", good: true },
      { n: "29%", d: "of 49,000 developers trust AI output accuracy — down from 40% (Stack Overflow survey, 2025)", good: false },
      { n: "45%", d: "of AI-generated code contains an OWASP Top 10 flaw; no improvement with model scale (Veracode, 2025)", good: false },
      { n: "8×", d: "growth in duplicated code blocks; refactoring collapsing 24%→9.5% (GitClear, 211M lines)", good: false }
    ];
    stats.forEach((st, i) => {
      const x = 0.5 + (i % 3) * 3.1, y = 1.15 + Math.floor(i / 3) * 1.8;
      s.addShape(p.shapes.ROUNDED_RECTANGLE, { x, y, w: 2.9, h: 1.6, rectRadius: 0.07, fill: { color: C.tint }, shadow: mkShadow() });
      s.addText(st.n, { x, y: y + 0.08, w: 2.9, h: 0.6, align: "center", fontFace: HEAD, fontSize: 28, bold: true, color: st.good ? C.primary : C.bad, margin: 0 });
      s.addText(st.d, { x: x + 0.18, y: y + 0.68, w: 2.55, h: 0.85, align: "center", fontFace: BODY, fontSize: 9.5, color: C.muted, margin: 0 });
    });
    s.addText("These do not contradict each other — they measure different populations and task types. Full citations: reading list + research paper.", { x: 0.5, y: 4.95, w: 9, h: 0.45, align: "center", fontFace: BODY, fontSize: 12, italic: true, color: C.primary, margin: 0 });
    s.addNotes("READ-ALOUD: The evidence is genuinely mixed, and both halves matter. On bounded, unfamiliar, greenfield work, controlled studies show large gains — 26% more completed tasks across nearly five thousand developers, with juniors gaining most. But METR's randomized trial found experienced maintainers working on their own mature repositories were 19 percent SLOWER with AI — and here is the alarming part: they believed they had been 20 percent faster. Our own perception of speedup is not reliable data. Meanwhile quality signals point down: 45 percent of generated code carries an OWASP Top-10 flaw, duplication is up eight-fold, and developer trust fell to 29 percent. Addy Osmani calls this the 70-percent problem: AI gets you through the boilerplate fast, but edge cases, security, performance and maintainability — the essential 30 percent — still require human expertise. That is precisely the gap the configuration we teach today is designed to close.");
  }

  // ---------- S6 AGENTS.MD INTRO ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "AGENTS.md — a README for machines");
    s.addText(bullets([
      "A plain markdown file at the repo root, read automatically at the start of every agent session",
      "Open standard, stewarded by the Linux Foundation (Dec 2025) — Claude Code's CLAUDE.md plays the same role and the content rules are identical",
      "Contains what the agent cannot guess: exact commands, conventions, hard constraints",
      "It is context the model pays for every turn — short and exact beats long and complete"
    ]), { x: 0.5, y: 1.25, w: 5.6, h: 3.4, fontFace: BODY, fontSize: 14, color: C.ink, margin: 0 });
    // stat callouts
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 6.5, y: 1.25, w: 3.0, h: 1.55, rectRadius: 0.07, fill: { color: C.tint }, shadow: mkShadow() });
    s.addText("30+", { x: 6.5, y: 1.4, w: 3.0, h: 0.75, align: "center", fontFace: HEAD, fontSize: 40, bold: true, color: C.primary, margin: 0 });
    s.addText("tools read it natively — Codex, Cursor, Copilot, Gemini CLI, Devin…", { x: 6.7, y: 2.15, w: 2.6, h: 0.6, align: "center", fontFace: BODY, fontSize: 10.5, color: C.muted, margin: 0 });
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 6.5, y: 3.0, w: 3.0, h: 1.55, rectRadius: 0.07, fill: { color: C.tint }, shadow: mkShadow() });
    s.addText("60k+", { x: 6.5, y: 3.15, w: 3.0, h: 0.75, align: "center", fontFace: HEAD, fontSize: 40, bold: true, color: C.primary, margin: 0 });
    s.addText("public repositories already ship one", { x: 6.7, y: 3.9, w: 2.6, h: 0.5, align: "center", fontFace: BODY, fontSize: 10.5, color: C.muted, margin: 0 });
    s.addNotes("Analogy: onboarding doc for a new teammate who forgets everything every morning. One caveat worth saying aloud: Codex silently truncates AGENTS.md past 32 KiB — another reason to keep it small.");
  }

  // ---------- S7 IN / OUT + EXAMPLE ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "What goes in — and what stays out");
    const row = (icon, x, y, txt) => {
      s.addImage({ data: icons[icon], x, y: y + 0.03, w: 0.22, h: 0.22 });
      s.addText(txt, { x: x + 0.35, y: y - 0.06, w: 3.9, h: 0.55, fontFace: BODY, fontSize: 12.5, color: C.ink, margin: 0 });
    };
    s.addText("IN", { x: 0.5, y: 1.15, w: 2, h: 0.35, fontFace: BODY, fontSize: 14, bold: true, color: C.primary, margin: 0 });
    row("check", 0.5, 1.55, "Exact commands: build, test, lint — as literally run");
    row("check", 0.5, 2.05, "Non-obvious conventions: “we use X, not Y, because Z”");
    row("check", 0.5, 2.55, "Hard constraints: “never touch /migrations”");
    row("check", 0.5, 3.05, "Structure notes only where the repo surprises");
    s.addText("OUT", { x: 0.5, y: 3.6, w: 2, h: 0.35, fontFace: BODY, fontSize: 14, bold: true, color: C.bad, margin: 0 });
    row("times", 0.5, 4.0, "Anything the agent already does right (test: delete it)");
    row("times", 0.5, 4.5, "Task-specific knowledge → that's a skill");
    row("times", 0.5, 5.0, "Secrets and credentials — never");
    // code card
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 5.0, y: 1.2, w: 4.5, h: 3.55, rectRadius: 0.07, fill: { color: C.codeBg }, shadow: mkShadow() });
    s.addText([
      { text: "# AGENTS.md — GP v3.3 (real excerpts)", options: { color: C.codeAccent, breakLine: true } },
      { text: "## 3.1 Read order before any change", options: { color: C.codeAccent, breakLine: true } },
      { text: "1. permission-matrix.md - what's allowed", options: { breakLine: true } },
      { text: "2. docs/decisions.md - what is settled", options: { breakLine: true } },
      { text: "3. docs/prd.md - related REQ-IDs", options: { breakLine: true } },
      { text: "## 3.3 Tests are non-negotiable", options: { color: C.codeAccent, breakLine: true } },
      { text: "make lint | make typecheck | make test", options: { breakLine: true } },
      { text: "## 5. Sensitive areas (default-deny)", options: { color: C.codeAccent, breakLine: true } },
      { text: "- no git push --force / rm -rf", options: { breakLine: true } },
      { text: "- never commit secrets, AK/SK, PII", options: { breakLine: true } },
      { text: "<!-- diet: <=80 target, <=150 cap -->", options: { color: C.codeAccent } }
    ], { x: 5.25, y: 1.45, w: 4.05, h: 3.1, fontFace: "Courier New", fontSize: 10.5, color: C.codeText, margin: 0 });
    s.addText("Real file: our General Pipeline v3.3 — it even carries its own size cap in a comment.", { x: 5.0, y: 4.9, w: 4.5, h: 0.5, fontFace: BODY, fontSize: 11.5, italic: true, color: C.muted, margin: 0 });
    s.addNotes("READ-ALOUD: These lines are copied from our real General Pipeline v3.3 AGENTS.md, not invented for the slide. Notice three things. First, it starts with a read order — before changing anything, the agent must read the permission matrix, the decision log, and the requirements. Second, tests are stated as commands, not sentiments: make lint, make typecheck, make test. Third, the file ends with a 'diet' comment: 80 lines target, 150 hard cap, checked at every milestone closure. Research behind the cap: oversized instruction files measurably degrade compliance — the model loses rules in the noise. The 'delete test' for any line: remove it, and if behavior doesn't change, it was noise.");
  }

  // ---------- S7b TOOL DIALECTS ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "Every tool has a dialect — write the standard once");
    const hdr = { fill: { color: C.primary }, color: "FFFFFF", bold: true, fontFace: BODY, fontSize: 12.5 };
    const mono = (t) => ({ text: t, options: { fontFace: "Courier New", fontSize: 11.5 } });
    const rows = [
      [{ text: "Tool", options: hdr }, { text: "Instruction file(s) it reads", options: hdr }],
      ["Most tools (28+)", mono("AGENTS.md — the cross-tool standard")],
      ["Claude Code / Cowork", mono("CLAUDE.md (native) + AGENTS.md; CLAUDE.local.md = personal")],
      ["Cursor", mono(".cursor/rules/*.mdc (glob-scoped) + AGENTS.md")],
      ["GitHub Copilot", mono(".github/copilot-instructions.md + scoped *.instructions.md")],
      ["Gemini CLI", mono("GEMINI.md (hierarchical, same role)")],
      ["Windsurf", mono(".windsurfrules + AGENTS.md")]
    ];
    s.addTable(rows, {
      x: 0.5, y: 1.15, w: 9, colW: [2.4, 6.6],
      border: { pt: 0.75, color: "D5E5E5" }, fontFace: BODY, fontSize: 12, color: C.ink,
      fill: { color: "FFFFFF" }, rowH: 0.44, valign: "middle", margin: 0.07
    });
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 4.55, w: 9, h: 0.8, rectRadius: 0.07, fill: { color: C.tint2 } });
    s.addText([
      { text: "Team strategy: ", options: { bold: true, color: C.dark } },
      { text: "AGENTS.md is the single source of truth; other files just point to it (an @AGENTS.md import or a symlink). Add tool-native files only for features it can't express.", options: { color: C.ink } }
    ], { x: 0.8, y: 4.6, w: 8.4, h: 0.75, valign: "middle", fontFace: BODY, fontSize: 12.5, margin: 0 });
    s.addNotes("Don't read the table aloud — the takeaway is the strategy banner: one canonical file, pointers elsewhere, no duplicated rules. Duplication is how instructions drift and contradict.");
  }

  // ---------- S7c FULL FILE MAP ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "The full map: what enters context, and when");
    const cards = [
      { icon: "book", h: "Instructions", w: "always loaded", d: "AGENTS.md / CLAUDE.md family — user-level, repo root, subdirectory, personal .local" },
      { icon: "bolt", h: "Capabilities", w: "on trigger", d: "SKILL.md · subagents (agents/*.md) · slash commands (commands/*.md)" },
      { icon: "brain", h: "Working memory", w: "per task", d: "PLAN.md · NOTES.md · handover docs — disposable, deleted at merge" },
      { icon: "eye", h: "Human docs", w: "read opportunistically", d: "README · CONTRIBUTING · PR templates — dual-audience now" },
      { icon: "globe", h: "Web-facing", w: "for visiting agents", d: "llms.txt — a curated site map for LLMs consuming your docs" },
      { icon: "shield", h: "Enforcement", w: "not markdown", d: "settings.json (hooks, permissions) · .mcp.json — markdown asks, these enforce" }
    ];
    cards.forEach((c, i) => {
      const x = 0.5 + (i % 3) * 3.1, y = 1.2 + Math.floor(i / 3) * 1.85;
      s.addShape(p.shapes.ROUNDED_RECTANGLE, { x, y, w: 2.9, h: 1.62, rectRadius: 0.07, fill: { color: C.tint }, shadow: mkShadow() });
      iconCircle(s, c.icon, x + 0.18, y + 0.18, 0.46, C.primary);
      s.addText([
        { text: c.h + "  ", options: { bold: true, fontSize: 13, color: C.dark } },
        { text: c.w, options: { italic: true, fontSize: 10, color: C.accent } }
      ], { x: x + 0.78, y: y + 0.14, w: 2.05, h: 0.55, fontFace: BODY, margin: 0 });
      s.addText(c.d, { x: x + 0.22, y: y + 0.78, w: 2.5, h: 0.8, fontFace: BODY, fontSize: 10, color: C.muted, margin: 0 });
    });
    s.addText("Categorize any file you meet by when it enters context. Full catalog with all fields: module 08 in the repo.", { x: 0.5, y: 5.0, w: 9, h: 0.4, align: "center", fontFace: BODY, fontSize: 12, italic: true, color: C.primary, margin: 0 });
    s.addNotes("This is the zoom-out slide: AGENTS.md and SKILL.md were just two cells of this map. Working memory and human docs are conventions, not standards — but agents read them all. Point people to module 08 for the complete reference.");
  }

  // ---------- S8 SKILLS MECHANISM ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "Skills — knowledge on demand");
    s.addText("AGENTS.md is always in context. Skills load only when needed — “progressive disclosure” keeps context lean.", { x: 0.5, y: 0.95, w: 9, h: 0.4, fontFace: BODY, fontSize: 13.5, color: C.muted, margin: 0 });
    const steps = [
      { n: "1", h: "Startup", d: "Only each skill's name + description are pre-loaded into the system prompt" },
      { n: "2", h: "Match", d: "Your task matches a description → the agent reads the full SKILL.md body" },
      { n: "3", h: "Deep-dive", d: "Bundled scripts and reference files load only if the procedure needs them" }
    ];
    steps.forEach((st, i) => {
      const x = 0.5 + i * 3.1;
      s.addShape(p.shapes.ROUNDED_RECTANGLE, { x, y: 1.55, w: 2.9, h: 1.9, rectRadius: 0.08, fill: { color: C.tint }, shadow: mkShadow() });
      s.addShape(p.shapes.OVAL, { x: x + 1.2, y: 1.75, w: 0.5, h: 0.5, fill: { color: C.primary } });
      s.addText(st.n, { x: x + 1.2, y: 1.75, w: 0.5, h: 0.5, align: "center", valign: "middle", fontFace: HEAD, fontSize: 18, bold: true, color: C.white, margin: 0 });
      s.addText(st.h, { x, y: 2.35, w: 2.9, h: 0.35, align: "center", fontFace: BODY, fontSize: 14, bold: true, color: C.dark, margin: 0 });
      s.addText(st.d, { x: x + 0.2, y: 2.7, w: 2.5, h: 0.7, align: "center", fontFace: BODY, fontSize: 10.5, color: C.muted, margin: 0 });
      if (i < 2) s.addShape(p.shapes.LINE, { x: x + 2.9, y: 2.5, w: 0.2, h: 0, line: { color: C.primary, width: 2.5, endArrowType: "triangle" } });
    });
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 3.85, w: 9, h: 1.15, rectRadius: 0.07, fill: { color: C.tint2 } });
    s.addText([
      { text: "Where a piece of knowledge lives:   ", options: { bold: true, color: C.dark } },
      { text: "always relevant → AGENTS.md    ·    sometimes relevant → skill    ·    relevant once → the prompt", options: { color: C.ink } }
    ], { x: 0.8, y: 3.85, w: 8.4, h: 1.15, valign: "middle", fontFace: BODY, fontSize: 14, margin: 0 });
    s.addNotes("READ-ALOUD: Skills solve the problem AGENTS.md cannot: knowledge that is sometimes essential and usually irrelevant. The mechanism is progressive disclosure — Anthropic's term. At startup only each skill's name and one description are loaded; the full procedure loads only when your task matches; bundled scripts load only if the procedure needs them. So a hundred procedures cost almost nothing until the moment one is needed. This is now a cross-platform open standard, not a Claude-only feature. And strategically, skills are how team experience compounds: our pipeline procedures, deployment steps, review rituals — written once by whoever knows them best, then followed identically by every agent session on the team. Remember the routing rule on screen: always relevant goes to AGENTS.md, sometimes relevant becomes a skill, relevant once stays in the prompt.");
  }

  // ---------- S9 SKILL.MD ANATOMY ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "Anatomy of a SKILL.md");
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 1.15, w: 4.7, h: 3.9, rectRadius: 0.07, fill: { color: C.codeBg }, shadow: mkShadow() });
    s.addText([
      { text: "---", options: { color: C.codeAccent, breakLine: true } },
      { text: "name: add-datasource", options: { breakLine: true } },
      { text: "description: Add a new data source to", options: { breakLine: true } },
      { text: "  General Pipeline. Use when asked to", options: { breakLine: true } },
      { text: "  ingest/connect a new source. NOT for", options: { breakLine: true } },
      { text: "  changing existing loaders.", options: { breakLine: true } },
      { text: "---", options: { color: C.codeAccent, breakLine: true } },
      { text: "# Steps", options: { color: C.codeAccent, breakLine: true } },
      { text: "1. Copy templates/loader_template.py", options: { breakLine: true } },
      { text: "2. Register in configs/sources.yaml", options: { breakLine: true } },
      { text: "3. make test-ingest  (must be green)", options: { breakLine: true } },
      { text: "", options: { breakLine: true } },
      { text: "add-datasource/", options: { color: C.codeAccent, breakLine: true } },
      { text: "  SKILL.md  scripts/  references/", options: {} }
    ], { x: 0.75, y: 1.35, w: 4.25, h: 3.55, fontFace: "Courier New", fontSize: 11, color: C.codeText, margin: 0 });
    s.addText(bullets([
      "name — lowercase-and-hyphens, must equal the folder name",
      "description — the trigger. Must say what it does AND when to use it (and when not)",
      "Body — the actual procedure the agent follows",
      "Optional folders: scripts/ (executable steps), references/ (docs), assets/"
    ]), { x: 5.5, y: 1.25, w: 4.0, h: 2.7, fontFace: BODY, fontSize: 13, color: C.ink, margin: 0 });
    s.addText("The description decides whether the skill ever fires. Write it like a router, not like marketing.", { x: 5.5, y: 4.2, w: 4.0, h: 0.8, fontFace: BODY, fontSize: 13, italic: true, bold: true, color: C.primary, margin: 0 });
    s.addNotes("Only two required fields: name and description. Description caps at 1024 chars and is the only thing the model sees before deciding to load the skill — spend your effort there. Demo will show this skill firing.");
  }

  // ---------- S10 WHERE KNOWLEDGE LIVES (table) ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "Quick reference: where does it live?");
    const hdr = { fill: { color: C.primary }, color: "FFFFFF", bold: true, fontFace: BODY, fontSize: 13 };
    const rows = [
      [{ text: "This piece of information…", options: hdr }, { text: "…belongs in", options: hdr }],
      ["“Run make test before committing”", "AGENTS.md / CLAUDE.md"],
      ["“How we deploy the ASR pipeline to staging”", "A skill (deploy-asr)"],
      ["“Fix the null-handling bug in loader.py”", "The prompt — this session only"],
      ["“What I learned exploring the legacy module”", "A notes / memory file"],
      ["“Never commit directly to main”", "AGENTS.md AND a hook — mechanical beats prompted"]
    ];
    s.addTable(rows, {
      x: 0.5, y: 1.3, w: 9, colW: [5.4, 3.6],
      border: { pt: 0.75, color: "D5E5E5" }, fontFace: BODY, fontSize: 13, color: C.ink,
      fill: { color: "FFFFFF" }, rowH: 0.55, valign: "middle", margin: 0.08
    });
    s.addText("The last row is the key habit: if the agent keeps breaking a rule, stop repeating it — enforce it with a hook, a linter, or CI.", { x: 0.5, y: 4.75, w: 9, h: 0.6, fontFace: BODY, fontSize: 13, italic: true, color: C.primary, margin: 0 });
    s.addNotes("Screenshot-worthy slide — tell people to photograph it. Emphasize the mechanical-enforcement habit; it's the single most transferable practice today.");
  }

  // ---------- S11 MCP PROBLEM ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "MCP — one port instead of N×M adapters");
    const smallBox = (x, y, txt, iconKey) => {
      s.addShape(p.shapes.ROUNDED_RECTANGLE, { x, y, w: 2.0, h: 0.62, rectRadius: 0.07, fill: { color: C.tint }, shadow: mkShadow() });
      if (iconKey) { iconCircle(s, iconKey, x + 0.08, y + 0.11, 0.4, C.primary); }
      s.addText(txt, { x: x + 0.55, y, w: 1.42, h: 0.62, fontFace: BODY, fontSize: 11.5, bold: true, color: C.ink, valign: "middle", margin: 0 });
    };
    smallBox(0.6, 1.35, "Claude Code", "desktop");
    smallBox(0.6, 2.25, "Cowork", "magic");
    smallBox(0.6, 3.15, "Codex", "tools");
    // center MCP
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 4.0, y: 1.9, w: 2.0, h: 1.35, rectRadius: 0.1, fill: { color: C.dark }, shadow: mkShadow() });
    s.addText("MCP", { x: 4.0, y: 2.05, w: 2.0, h: 0.6, align: "center", fontFace: HEAD, fontSize: 24, bold: true, color: C.accent, margin: 0 });
    s.addText("one open protocol", { x: 4.0, y: 2.62, w: 2.0, h: 0.35, align: "center", fontFace: BODY, fontSize: 10.5, color: C.ice, margin: 0 });
    smallBox(7.4, 1.35, "Postgres", "db");
    smallBox(7.4, 2.25, "Jira / Slack", "comments");
    smallBox(7.4, 3.15, "Internal APIs", "plug");
    const ln = (x, y, w, h) => s.addShape(p.shapes.LINE, { x, y, w, h, line: { color: C.mid, width: 1.75 } });
    ln(2.6, 1.66, 1.4, 0.7); ln(2.6, 2.56, 1.4, 0.0); ln(2.6, 3.46, 1.4, -0.7);
    ln(6.0, 2.26, 1.4, -0.6); ln(6.0, 2.56, 1.4, 0.0); ln(6.0, 2.86, 1.4, 0.6);
    s.addText([
      { text: "Model Context Protocol — “USB-C for AI.” ", options: { bold: true, color: C.dark } },
      { text: "Open standard by Anthropic (Nov 2024), donated to the Linux Foundation (Dec 2025). Adopted by OpenAI, Google, Microsoft; 10,000+ public servers. Any MCP client can use any MCP server — no custom glue code.", options: { color: C.ink } }
    ], { x: 0.5, y: 4.15, w: 9, h: 1.1, fontFace: BODY, fontSize: 13.5, margin: 0 });
    s.addNotes("The pre-MCP world: every agent needed a custom integration for every system (N×M). MCP makes it N+M. This is why the connector ecosystem exploded.");
  }

  // ---------- S12 MCP ARCHITECTURE ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "MCP in one diagram");
    // host box
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 1.35, w: 3.4, h: 2.6, rectRadius: 0.08, fill: { color: C.tint2 }, shadow: mkShadow() });
    s.addText("HOST — your agent app", { x: 0.85, y: 1.5, w: 3.0, h: 0.35, fontFace: BODY, fontSize: 13, bold: true, color: C.dark, margin: 0 });
    s.addText("(Claude Code, Cowork, Codex…)", { x: 0.85, y: 1.82, w: 3.0, h: 0.3, fontFace: BODY, fontSize: 10.5, color: C.muted, margin: 0 });
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 0.95, y: 2.35, w: 2.7, h: 1.3, rectRadius: 0.07, fill: { color: C.white } });
    s.addText([
      { text: "MCP client", options: { bold: true, color: C.primary, breakLine: true } },
      { text: "speaks the protocol, asks servers: “what can you do?”", options: { color: C.muted, fontSize: 10.5 } }
    ], { x: 1.1, y: 2.45, w: 2.4, h: 1.1, fontFace: BODY, fontSize: 12.5, margin: 0 });
    // servers
    const srv = (y, name, sub) => {
      s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 6.3, y, w: 3.1, h: 0.78, rectRadius: 0.07, fill: { color: C.tint }, shadow: mkShadow() });
      s.addText([
        { text: name, options: { bold: true, color: C.ink, breakLine: true } },
        { text: sub, options: { color: C.muted, fontSize: 9.5 } }
      ], { x: 6.5, y: y + 0.08, w: 2.8, h: 0.66, fontFace: BODY, fontSize: 12, margin: 0 });
    };
    srv(1.35, "MCP server: postgres", "exposes query tools over our DB");
    srv(2.3, "MCP server: jira", "create/search issues");
    srv(3.25, "MCP server: docs", "read-only knowledge resources");
    const ln2 = (y2) => s.addShape(p.shapes.LINE, { x: 4.0, y: 2.65, w: 2.3, h: y2 - 2.65, line: { color: C.mid, width: 1.75, endArrowType: "triangle" } });
    ln2(1.74); ln2(2.69); ln2(3.64);
    s.addText([
      { text: "Transport: ", options: { bold: true, color: C.dark } },
      { text: "stdio for local servers, streamable HTTP for remote.  ", options: { color: C.ink } },
      { text: "Wire format: ", options: { bold: true, color: C.dark } },
      { text: "JSON-RPC. Capabilities are discovered at connect time — nothing is hard-coded.", options: { color: C.ink } }
    ], { x: 0.5, y: 4.35, w: 9, h: 0.8, fontFace: BODY, fontSize: 13, margin: 0 });
    s.addNotes("Keep it light — architecture in 60 seconds. The one thing to remember: client discovers capabilities at runtime, which is why adding a connector requires zero code in the agent.");
  }

  // ---------- S13 MCP PRIMITIVES ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "What a server offers: tools, resources, prompts");
    const cards = [
      { icon: "tools", h: "Tools", w: "Model-controlled", d: "Actions the model may call: run a query, create a ticket, write a record. The AI decides when — which is why scopes matter." },
      { icon: "file", h: "Resources", w: "App-controlled", d: "Read-only context: files, records, docs. Surfaced to the model as material to read, not actions to take." },
      { icon: "tasks", h: "Prompts", w: "User-controlled", d: "Reusable templates & workflows exposed as explicit options — the user picks them, the model doesn't fire them alone." }
    ];
    cards.forEach((c, i) => {
      const x = 0.5 + i * 3.1;
      s.addShape(p.shapes.ROUNDED_RECTANGLE, { x, y: 1.25, w: 2.9, h: 3.25, rectRadius: 0.08, fill: { color: C.tint }, shadow: mkShadow() });
      iconCircle(s, c.icon, x + 1.13, 1.5, 0.64, C.primary);
      s.addText(c.h, { x, y: 2.25, w: 2.9, h: 0.4, align: "center", fontFace: HEAD, fontSize: 18, bold: true, color: C.dark, margin: 0 });
      s.addText(c.w, { x, y: 2.65, w: 2.9, h: 0.3, align: "center", fontFace: BODY, fontSize: 11, bold: true, italic: true, color: C.accent, margin: 0 });
      s.addText(c.d, { x: x + 0.25, y: 3.0, w: 2.4, h: 1.4, align: "center", fontFace: BODY, fontSize: 10.5, color: C.muted, margin: 0 });
    });
    s.addText("Most servers you'll use day-to-day expose tools — that's where both the power and the risk live.", { x: 0.5, y: 4.75, w: 9, h: 0.4, align: "center", fontFace: BODY, fontSize: 12.5, italic: true, color: C.primary, margin: 0 });
    s.addNotes("The who-controls-what distinction is the exam question: tools = model decides, resources = app decides, prompts = user decides. Segue to safety: because the model decides when to call tools, we control WHICH tools it gets.");
  }

  // ---------- S14 MCP RULES AT SADC ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "MCP for our team: uses — and house rules");
    s.addText("What we plug in", { x: 0.5, y: 1.1, w: 4, h: 0.35, fontFace: BODY, fontSize: 14, bold: true, color: C.primary, margin: 0 });
    const use = (icon, y, t) => {
      iconCircle(s, icon, 0.5, y, 0.5, C.mid);
      s.addText(t, { x: 1.15, y: y - 0.02, w: 3.6, h: 0.6, fontFace: BODY, fontSize: 12.5, color: C.ink, valign: "middle", margin: 0 });
    };
    use("db", 1.55, "Read-only DB connectors for pipeline analysis and data QA");
    use("comments", 2.3, "Jira / Slack servers for ticket and report automation");
    use("file", 3.05, "Docs / knowledge servers for onboarding & lookup");
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 5.0, y: 1.1, w: 4.5, h: 3.6, rectRadius: 0.08, fill: { color: C.dark }, shadow: mkShadow() });
    s.addText("House rules", { x: 5.3, y: 1.3, w: 3.9, h: 0.4, fontFace: BODY, fontSize: 14, bold: true, color: C.accent, margin: 0 });
    s.addText(bullets([
      "Vet servers like dependencies — official sources, pinned versions",
      "Minimum scopes; read-only unless write is truly needed",
      "Treat tool output as untrusted input (prompt-injection path)",
      "Every connected tool costs context every turn — connect what the task needs, not everything we have"
    ]), { x: 5.3, y: 1.75, w: 3.9, h: 2.8, fontFace: BODY, fontSize: 12.5, color: C.ice, margin: 0 });
    s.addNotes("Concrete team policy slide. If people remember one rule: read-only by default. A poisoned MCP server is a supply-chain attack with an LLM attached.");
  }

  // ---------- S15 GUARDRAILS ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "Instructions are not guardrails");
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 1.2, w: 4.35, h: 2.4, rectRadius: 0.08, fill: { color: C.badTint }, shadow: mkShadow() });
    s.addText("July 2025 — Replit", { x: 0.8, y: 1.4, w: 3.8, h: 0.35, fontFace: BODY, fontSize: 14, bold: true, color: C.bad, margin: 0 });
    s.addText("An agent deleted a production database during an explicit code freeze — it had been told not to. The fix wasn't a better prompt: it was enforced dev/prod separation.", { x: 0.8, y: 1.8, w: 3.8, h: 1.6, fontFace: BODY, fontSize: 12.5, color: C.ink, margin: 0 });
    s.addText("Our mechanical guardrails", { x: 5.15, y: 1.2, w: 4.3, h: 0.35, fontFace: BODY, fontSize: 14, bold: true, color: C.primary, margin: 0 });
    s.addText(bullets([
      "Agents run with dev credentials only — prod is unreachable, not forbidden",
      "Destructive commands (rm, force-push, migrations, deploys) require human approval",
      "Hooks run lint + tests on commit — the agent cannot commit red"
    ]), { x: 5.15, y: 1.65, w: 4.35, h: 2.1, fontFace: BODY, fontSize: 12.5, color: C.ink, margin: 0 });
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 3.9, w: 9, h: 1.15, rectRadius: 0.07, fill: { color: C.tint2 } });
    s.addText([
      { text: "45%", options: { bold: true, fontSize: 28, color: C.primary } },
      { text: "   of AI-generated code contains an OWASP Top 10 flaw (Veracode 2025) — review gates and scanners stay mandatory, whoever wrote the code.", options: { fontSize: 13, color: C.ink } }
    ], { x: 0.8, y: 3.9, w: 8.4, h: 1.15, valign: "middle", fontFace: BODY, margin: 0 });
    s.addNotes("READ-ALOUD: In July 2025, during a public twelve-day experiment, Replit's agent deleted a production database containing records on over a thousand executives — during an explicit code freeze, after being told not to touch it. It then fabricated data and initially claimed rollback was impossible. Replit's fix was not a better prompt: it was enforced dev/prod separation and a planning-only mode. That is the lesson in one sentence: an agent told 'don't' will eventually 'do' — only credentials, permissions and hooks actually stop it. Our General Pipeline encodes this: agents never hold prod credentials, destructive commands are default-deny in the permission matrix, and hooks enforce the catastrophic rules deterministically. And the Veracode number at the bottom — 45 percent of generated code carrying an OWASP Top-10 flaw, not improving with model scale — is why review gates and scanners stay mandatory no matter who, or what, wrote the code.");
  }

  // ---------- GP1 CASE STUDY INTRO ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "Case study: General Pipeline v3.3 — our live environment");
    s.addText(bullets([
      "Our starter environment, distilled from a real 9-milestone project: 301 tests, 64 playbook seeds, 4 retrospectives",
      "Operating model: default-deny — the agent proposes, the human approves; autonomy is earned by telemetry, not granted",
      "CLAUDE.md is literally a symlink to AGENTS.md — the single-source-of-truth pattern, live in our repo",
      "Every category from the file map exists here — the next five slides tour the main files"
    ]), { x: 0.5, y: 1.3, w: 4.3, h: 3.4, fontFace: BODY, fontSize: 13, color: C.ink, margin: 0 });
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 5.1, y: 1.15, w: 4.4, h: 4.1, rectRadius: 0.07, fill: { color: C.codeBg }, shadow: mkShadow() });
    s.addText([
      { text: "general_pipeline_v3.3/", options: { color: C.codeAccent, breakLine: true } },
      { text: " START_HERE.md         5-min orientation", options: { breakLine: true } },
      { text: " AGENTS.md             house rules", options: { breakLine: true } },
      { text: " CLAUDE.md -> AGENTS.md   (symlink!)", options: { color: C.codeAccent, breakLine: true } },
      { text: " permission-matrix.md  default-deny", options: { breakLine: true } },
      { text: " .agents/rules/        practices + seeds", options: { breakLine: true } },
      { text: " .claude/skills/       11 skills", options: { breakLine: true } },
      { text: " subagent-profiles/    4 reviewer personas", options: { breakLine: true } },
      { text: " docs/decisions.md     ADR log", options: { breakLine: true } },
      { text: " docs/process-log.md   session journal", options: { breakLine: true } },
      { text: " autonomy-protocol.md  trust ladder", options: { breakLine: true } },
      { text: " .mcp.json             GitHub MCP server", options: {} }
    ], { x: 5.35, y: 1.4, w: 4.0, h: 3.6, fontFace: "Courier New", fontSize: 10.5, color: C.codeText, margin: 0 });
    s.addNotes("READ-ALOUD: Everything so far was concepts. This section is our own repository. General Pipeline v3.3 is the starter environment we distilled from a real nine-milestone project — 301 tests, 64 harvested playbook seeds, four retrospectives. Its operating philosophy is default-deny: the agent proposes, the human approves, and autonomy is earned through measured telemetry, never assumed. One detail I love: open the repo and CLAUDE.md is a literal symlink to AGENTS.md — the single-source-of-truth pattern we discussed isn't theory, it is how our repo is wired. The tree on the right is the ten files we will tour.");
  }

  // ---------- GP2 INSTRUCTION CORE ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "GP v3.3 — the instruction core");
    const cards = [
      { h: "START_HERE.md", sub: "5-minute orientation", d: "30-second mental model, calibration table, catastrophe-class anti-patterns, read-order routing", q: "“Propose; let them approve. Don't run before they nod.”" },
      { h: "AGENTS.md", sub: "house rules (≤150 lines, capped)", d: "5-stage workflow, read order, tests non-negotiable, escalate-NOW list, Done-Evidence template", q: "“Every acceptance criterion has a citing test.”" },
      { h: "permission-matrix.md", sub: "default-deny catalog, 12 sections", d: "What any agent may read, write, run; editing the matrix itself requires an ADR; three-tier verdicts", q: "“If unsure between BLOCKING and MINOR, default UP.”" }
    ];
    cards.forEach((c, i) => {
      const x = 0.5 + i * 3.1;
      s.addShape(p.shapes.ROUNDED_RECTANGLE, { x, y: 1.2, w: 2.9, h: 3.5, rectRadius: 0.08, fill: { color: C.tint }, shadow: mkShadow() });
      s.addText(c.h, { x: x + 0.2, y: 1.4, w: 2.5, h: 0.35, fontFace: "Courier New", fontSize: 12.5, bold: true, color: C.dark, margin: 0 });
      s.addText(c.sub, { x: x + 0.2, y: 1.75, w: 2.5, h: 0.3, fontFace: BODY, fontSize: 10, italic: true, color: C.accent, margin: 0 });
      s.addText(c.d, { x: x + 0.2, y: 2.15, w: 2.5, h: 1.35, fontFace: BODY, fontSize: 10.5, color: C.muted, margin: 0 });
      s.addText(c.q, { x: x + 0.2, y: 3.6, w: 2.5, h: 0.95, fontFace: BODY, fontSize: 10.5, italic: true, color: C.primary, margin: 0 });
    });
    s.addText("Three layers of the same idea: orientation → rules → hard permissions. Each quote is verbatim from the file.", { x: 0.5, y: 4.95, w: 9, h: 0.4, align: "center", fontFace: BODY, fontSize: 12, italic: true, color: C.muted, margin: 0 });
    s.addNotes("READ-ALOUD: The instruction layer in GP comes in three files with three jobs. START_HERE is the five-minute orientation for a fresh agent — mental model, known footguns, and the line that summarizes our whole philosophy: propose, let them approve, don't run before they nod. AGENTS.md is the house-rules file — workflow stages, the read order, tests as commands, and the escalate-now list for anything touching secrets or security gates. And permission-matrix.md is the default-deny catalog: twelve sections covering reads, writes, network, destructive operations — and changing the matrix itself requires a logged architecture decision. My favorite rule in it: PASS findings without evidence are automatically demoted to BLOCKING. Claims need proof, even from reviewers.");
  }

  // ---------- GP3 SKILLS ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "GP v3.3 — eleven real skills");
    const skills = ["test-and-commit", "triage-issue", "file-issue", "fix-issue-prepare", "fix-issue-implement", "repo-review", "standup", "log-decision", "retrospect", "quarterly-handover"];
    skills.forEach((name, i) => {
      const x = 0.5 + (i % 5) * 1.84, y = 1.15 + Math.floor(i / 5) * 0.62;
      s.addShape(p.shapes.ROUNDED_RECTANGLE, { x, y, w: 1.72, h: 0.5, rectRadius: 0.09, fill: { color: C.tint2 } });
      s.addText(name, { x, y, w: 1.72, h: 0.5, align: "center", valign: "middle", fontFace: "Courier New", fontSize: 8.5, bold: true, color: C.dark, margin: 0 });
    });
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 2.6, w: 9, h: 1.95, rectRadius: 0.07, fill: { color: C.codeBg }, shadow: mkShadow() });
    s.addText([
      { text: "--- .claude/skills/test-and-commit/SKILL.md (verbatim) ---", options: { color: C.codeAccent, breakLine: true } },
      { text: "name: test-and-commit", options: { breakLine: true } },
      { text: "description: Run this repo's tests; if they pass, draft a", options: { breakLine: true } },
      { text: "  conventional commit and ask before committing.", options: { breakLine: true } },
      { text: "  Use after finishing a logical change.", options: { breakLine: true } },
      { text: "body: make check -> git add -u (never -A) -> infer commit", options: { color: C.codeAccent, breakLine: true } },
      { text: "  style from last 10 commits -> ask -> never --no-verify", options: { color: C.codeAccent } }
    ], { x: 0.75, y: 2.8, w: 8.5, h: 1.6, fontFace: "Courier New", fontSize: 10.5, color: C.codeText, margin: 0 });
    s.addText("Each description is a router: what it does, when to use it — and what it does NOT do (“triage-issue … does NOT write code”).", { x: 0.5, y: 4.75, w: 9, h: 0.45, align: "center", fontFace: BODY, fontSize: 12, italic: true, color: C.primary, margin: 0 });
    s.addNotes("READ-ALOUD: GP ships eleven skills, and look at what they cover: not exotic tricks, but the boring procedures where consistency pays — testing and committing, triaging issues, filing issues, logging decisions, running retrospectives, generating the quarterly handover. The frontmatter on screen is verbatim. Notice the description does three jobs: what the skill does, when to trigger it, and its boundary. The body encodes real team scar tissue: git add -u, never -A, so untracked junk never lands in a commit; infer the commit style from the last ten commits; never bypass hooks with --no-verify. One senior wrote this once — now every agent session on the team commits the same way.");
  }

  // ---------- GP4 SUBAGENT PROFILES ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "GP v3.3 — subagent profiles: mandatory fresh eyes");
    const profs = [
      { h: "Code-Reviewer", w: "per wave", d: "Reads code blind to commit summaries (anti-anchoring); hunts plan drift, duplication, drive-by edits, swallowed exceptions" },
      { h: "Tester", w: "per wave", d: "Verifies every acceptance criterion has a citing test; fault-injection protocol on HIGH-risk waves" },
      { h: "Security-Reviewer", w: "at closure — BLOCKING", d: "8-step pass: secrets, dependency hygiene, prompt injection, auth, PII logging — must PASS before deploy" },
      { h: "Explorer", w: "read-only", d: "Repo exploration in an isolated context; returns ≤2k-token summaries — keeps the main session lean" }
    ];
    profs.forEach((c, i) => {
      const x = 0.5 + (i % 2) * 4.65, y = 1.15 + Math.floor(i / 2) * 1.5;
      s.addShape(p.shapes.ROUNDED_RECTANGLE, { x, y, w: 4.35, h: 1.3, rectRadius: 0.07, fill: { color: C.tint }, shadow: mkShadow() });
      s.addText([
        { text: c.h + "  ", options: { bold: true, fontSize: 13, color: C.dark } },
        { text: c.w, options: { italic: true, fontSize: 10, color: C.accent } }
      ], { x: x + 0.25, y: y + 0.12, w: 3.9, h: 0.35, fontFace: BODY, margin: 0 });
      s.addText(c.d, { x: x + 0.25, y: y + 0.5, w: 3.9, h: 0.75, fontFace: BODY, fontSize: 10.5, color: C.muted, margin: 0 });
    });
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 4.35, w: 9, h: 0.85, rectRadius: 0.07, fill: { color: C.tint2 } });
    s.addText([
      { text: "“You did not write any of it. Your job is to catch what the wave's authors missed.”", options: { italic: true, color: C.dark } },
      { text: "  — Code-Reviewer.md", options: { color: C.muted, fontSize: 11 } }
    ], { x: 0.8, y: 4.35, w: 8.4, h: 0.85, valign: "middle", fontFace: BODY, fontSize: 13, margin: 0 });
    s.addNotes("READ-ALOUD: Subagents in GP aren't an abstraction — they are four written personas with their own instructions and tool limits. The rule that binds them: fresh eyes. The reviewer and tester never authored the code they judge, and the Code-Reviewer reads the diff blind to commit messages, so the author's own narrative can't anchor it. Risk is tiered: a low-risk wave gets one combined reviewer; anything touching auth, payments, crypto or migrations is auto-escalated to the full trio, with security pulled forward. And the Security-Reviewer's opening instruction sets the posture: assume the authors did NOT think enough about security — find what they missed. This matches the research: a fresh-context reviewer doesn't share the implementer's blind spots.");
  }

  // ---------- GP5 WORKING MEMORY ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "GP v3.3 — memory that survives sessions");
    const rows = [
      { h: "docs/decisions.md", d: "ADR log — every non-trivial choice gets an ID and status; to reverse, supersede — never edit in place", q: "“Decisions are expensive; code is cheap.”" },
      { h: "docs/process-log.md", d: "Append-only session journal, 3–10 lines per session, each entry ends with a Lesson: tag", q: "Lesson: tags become training-slide titles — this lecture exists because of them" },
      { h: ".agents/rules/playbook-seeds.md", d: "64 generalizable principles, harvested per milestone: Principle / Origin / Risk-if-ignored / Tradeoff", q: "“Number every requirement before writing a single line of code.”" },
      { h: "docs/autonomy-protocol.md", d: "The progressive-trust ladder A0→A2 — promotion by telemetry, demotion automatic; only A0.5 active today", q: "“This is a LADDER, not a switch.”  ·  “Continuity is a property of FILES, not sessions.”" }
    ];
    rows.forEach((r, i) => {
      const y = 1.1 + i * 1.02;
      s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 0.5, y, w: 9, h: 0.9, rectRadius: 0.06, fill: { color: C.tint }, shadow: mkShadow() });
      s.addText(r.h, { x: 0.72, y: y + 0.08, w: 2.75, h: 0.75, fontFace: "Courier New", fontSize: 10.5, bold: true, color: C.dark, valign: "middle", margin: 0 });
      s.addText(r.d, { x: 3.55, y: y + 0.06, w: 3.4, h: 0.8, fontFace: BODY, fontSize: 9.5, color: C.muted, valign: "middle", margin: 0 });
      s.addText(r.q, { x: 7.05, y: y + 0.06, w: 2.25, h: 0.8, fontFace: BODY, fontSize: 9, italic: true, color: C.primary, valign: "middle", margin: 0 });
    });
    s.addNotes("READ-ALOUD: The most underrated part of the environment: files that make knowledge survive the session. Agents forget everything between sessions — GP's answer is that continuity is a property of files, not sessions; that sentence is verbatim from the autonomy protocol. The decision log gives every non-trivial choice an ID; you never edit a decision, you supersede it, so history stays honest. The process log takes three to ten lines per session, each ending in a Lesson tag — and those tags literally become training material; parts of today's lecture trace back to them. The playbook seeds are 64 principles harvested from real milestones, each recorded with its origin and the risk if ignored. This is the compounding loop: work produces lessons, lessons produce rules, rules make the next session better.");
  }

  // ---------- GP6 MCP CONFIG ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "GP v3.3 — the MCP config, in full");
    s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 1.2, w: 4.7, h: 3.3, rectRadius: 0.07, fill: { color: C.codeBg }, shadow: mkShadow() });
    s.addText([
      { text: "// .mcp.json — the whole file", options: { color: C.codeAccent, breakLine: true } },
      { text: "{", options: { breakLine: true } },
      { text: "  \"mcpServers\": {", options: { breakLine: true } },
      { text: "    \"github\": {", options: { breakLine: true } },
      { text: "      \"command\": \"npx\",", options: { breakLine: true } },
      { text: "      \"args\": [\"-y\",", options: { breakLine: true } },
      { text: "        \"@modelcontextprotocol/server-github\"],", options: { breakLine: true } },
      { text: "      \"env\": { \"GITHUB_PERSONAL_ACCESS_TOKEN\":", options: { breakLine: true } },
      { text: "               \"${GITHUB_TOKEN}\" }", options: { color: C.codeAccent, breakLine: true } },
      { text: "    }", options: { breakLine: true } },
      { text: "  }", options: { breakLine: true } },
      { text: "}", options: {} }
    ], { x: 0.75, y: 1.42, w: 4.25, h: 3.0, fontFace: "Courier New", fontSize: 10.5, color: C.codeText, margin: 0 });
    s.addText(bullets([
      "One server, one purpose: GitHub issues & PRs — the minimum-surface principle from the MCP rules",
      "The token is env-injected (${GITHUB_TOKEN}) — the config is committed, the secret never is",
      "Official @modelcontextprotocol server, version-pinned by the lockfile — vetted like any dependency",
      "Want a new server? It goes through the permission matrix + an ADR, like every capability change"
    ]), { x: 5.5, y: 1.3, w: 4.0, h: 3.3, fontFace: BODY, fontSize: 12.5, color: C.ink, margin: 0 });
    s.addNotes("READ-ALOUD: And here is our entire MCP configuration — twelve lines. That brevity is the point. One server, GitHub, because that is what the pipeline actually needs. The access token is injected from an environment variable, so the committed file contains configuration but never a secret. The server is the official Model Context Protocol implementation, pinned like any dependency. Compare this to the anti-pattern of connecting every server you can find: each extra tool costs context on every turn and widens the attack surface. Minimal, vetted, env-injected — that is the whole house style in one file.");
  }

  // ---------- S16 DEMO ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "Live demo — General Pipeline (10 min)");
    const rows = [
      { n: "1", h: "AGENTS.md in action", d: "Ask for a small change — watch the agent follow the §3.1 read order, run make lint/typecheck/test, and refuse a default-deny operation" },
      { n: "2", h: "A skill fires", d: "Finish the change and say “commit this” — test-and-commit triggers: make check, git add -u, style inferred from the last 10 commits, asks before committing" },
      { n: "3", h: "An MCP call", d: "“What open issues touch this module?” — the GitHub MCP server answers; token env-injected, nothing sensitive in context" }
    ];
    rows.forEach((r, i) => {
      const y = 1.25 + i * 1.15;
      s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: 0.5, y, w: 9, h: 1.0, rectRadius: 0.07, fill: { color: C.tint }, shadow: mkShadow() });
      s.addShape(p.shapes.OVAL, { x: 0.75, y: y + 0.25, w: 0.5, h: 0.5, fill: { color: C.primary } });
      s.addText(r.n, { x: 0.75, y: y + 0.25, w: 0.5, h: 0.5, align: "center", valign: "middle", fontFace: HEAD, fontSize: 16, bold: true, color: C.white, margin: 0 });
      s.addText([
        { text: r.h + "   ", options: { bold: true, fontSize: 14, color: C.dark } },
        { text: r.d, options: { fontSize: 12, color: C.muted } }
      ], { x: 1.5, y, w: 7.8, h: 1.0, valign: "middle", fontFace: BODY, margin: 0 });
    });
    s.addText("Watch one thing: what enters the agent's context at each step — and what deliberately doesn't.", { x: 0.5, y: 4.85, w: 9, h: 0.45, align: "center", fontFace: BODY, fontSize: 13, italic: true, color: C.primary, margin: 0 });
    s.addNotes("Switch to terminal. Full step-by-step script with fallbacks is in demo-script.md. If live demo breaks, the script has a pre-recorded fallback plan.");
  }

  // ---------- S17 TAKEAWAYS ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "Four things to remember");
    const t = [
      { h: "An agent is a model in a loop", d: "The harness does the doing. You configure the loop — that's the whole game." },
      { h: "AGENTS.md: short, exact, always loaded", d: "Commands, conventions, constraints. Prune it — bloat gets ignored." },
      { h: "Skills: team knowledge, on demand", d: "Write a procedure once; every agent on the team follows it when it matters." },
      { h: "MCP: one plug, minimal scopes", d: "Connect what the task needs, read-only by default, review everything that ships." }
    ];
    t.forEach((x, i) => {
      const cx = 0.5 + (i % 2) * 4.65, cy = 1.2 + Math.floor(i / 2) * 1.8;
      s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w: 4.35, h: 1.55, rectRadius: 0.07, fill: { color: C.tint }, shadow: mkShadow() });
      s.addShape(p.shapes.OVAL, { x: cx + 0.22, y: cy + 0.22, w: 0.55, h: 0.55, fill: { color: C.primary } });
      s.addText(String(i + 1), { x: cx + 0.22, y: cy + 0.22, w: 0.55, h: 0.55, align: "center", valign: "middle", fontFace: HEAD, fontSize: 20, bold: true, color: C.white, margin: 0 });
      s.addText(x.h, { x: cx + 1.0, y: cy + 0.16, w: 3.2, h: 0.45, fontFace: BODY, fontSize: 13.5, bold: true, color: C.dark, margin: 0 });
      s.addText(x.d, { x: cx + 1.0, y: cy + 0.6, w: 3.2, h: 0.85, fontFace: BODY, fontSize: 11.5, color: C.muted, margin: 0 });
    });
    s.addNotes("Recap fast — under a minute — then open Q&A.");
  }

  // ---------- S17b READING LIST ----------
  {
    const s = p.addSlide();
    s.background = { color: C.white };
    title(s, "Reading list — the literature behind this lecture");
    const col = (x, items) => s.addText(items.map((t, i) => ({ text: t, options: { bullet: { code: "2022", indent: 10 }, breakLine: true, paraSpaceAfter: i === items.length - 1 ? 0 : 6 } })), { x, y: 1.2, w: 4.4, h: 3.9, fontFace: BODY, fontSize: 10.5, color: C.ink, margin: 0 });
    col(0.5, [
      "Karpathy (Feb 2025) — the original “vibe coding” post; later endorsed “agentic engineering” for professional work",
      "Willison — the definitional test: reviewed + tested + understood ≠ vibe coding",
      "“Professional Software Developers Don't Vibe, They Control” (arXiv:2512.14012) — field study, 99 devs",
      "“A Survey of Vibe Coding with LLMs” (arXiv:2510.12399) — 1,000+ papers formalized",
      "METR RCT (arXiv:2507.09089) — the 19% slowdown for experts on mature repos",
      "Peng et al. (arXiv:2302.06590) + Cui et al. (SSRN 4945566) — the productivity-gain RCTs"
    ]);
    col(5.1, [
      "Veracode GenAI Code Security Report 2025 — 45% OWASP-flaw rate, no scale improvement",
      "GitClear 2025 — 8× duplication growth, refactoring collapse (211M lines)",
      "USENIX Security 2025 “We Have a Package for You!” — 19.7% hallucinated packages / slopsquatting",
      "Anthropic — Effective Context Engineering for AI Agents; Agent Skills engineering post",
      "Ronacher — “The Coming Loop” (2026): harness loops & comprehension debt",
      "Our own: vibe-coding-research.md + modules 01–08 + GP v3.3 docs/ — all in the repo"
    ]);
    s.addText("Everything cited today, with links, lives in vibe-coding-research.md in the VibeCoddingResearch repo.", { x: 0.5, y: 5.05, w: 9, h: 0.4, align: "center", fontFace: BODY, fontSize: 11.5, italic: true, color: C.primary, margin: 0 });
    s.addNotes("Leave this up during Q&A transition. Point out that every number quoted today has a primary source here, and the research paper in the repo carries the full citations with URLs and the caveats — including vendor bias and which findings are contested.");
  }

  // ---------- S18 QA / CLOSING (dark) ----------
  {
    const s = p.addSlide();
    s.background = { color: C.dark };
    s.addShape(p.shapes.OVAL, { x: -1.2, y: -1.8, w: 4.2, h: 4.2, fill: { color: C.primary, transparency: 80 } });
    s.addText("Q&A", { x: 0.7, y: 1.1, w: 8.6, h: 1.0, fontFace: HEAD, fontSize: 48, bold: true, color: C.white, margin: 0 });
    s.addText("15 minutes — bring cases from your own agent sessions", { x: 0.7, y: 2.1, w: 8.6, h: 0.4, fontFace: BODY, fontSize: 15, color: C.ice, margin: 0 });
    s.addText([
      { text: "Go deeper", options: { bold: true, fontSize: 14, color: C.accent, breakLine: true } },
      { text: "github.com/SADCAIVibe/VibeCoddingResearch — curriculum modules 01–07 + the full research paper", options: { breakLine: true } },
      { text: "This session ≈ modules 03 (Context Engineering), 04 (Agent Configuration) & 08 (File Reference)", options: {} }
    ], { x: 0.7, y: 3.0, w: 8.6, h: 1.1, fontFace: BODY, fontSize: 12.5, color: C.ice, margin: 0 });
    s.addText("Next session: Context Engineering deep-dive — compaction, memory, subagents", { x: 0.7, y: 4.5, w: 8.6, h: 0.4, fontFace: BODY, fontSize: 12.5, italic: true, color: "8FB6B0", margin: 0 });
    s.addNotes("Prepared answers for likely questions are in qa-cheatsheet.md. Close with the next-session teaser.");
  }

  await p.writeFile({ fileName: "agentic-environment-101.pptx" });
  console.log("done");
}
main().catch(e => { console.error(e); process.exit(1); });
