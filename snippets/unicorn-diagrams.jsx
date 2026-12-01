export const UnicornSystemFlow = ({ initialMode = "overview" }) => {
  const [mode, setMode] = useState(initialMode);
  const [autoPlay, setAutoPlay] = useState(false);

  const modes = [
    {
      id: "overview",
      label: "Overview",
      badge: "1 catalog · 2 localities · 0 LLM inside",
      accent: "#5b5bd6",
      trace: "One Operation registry projects onto CLI, SKILL.md, /mcp, and /panel.",
      detail: "Live source actions execute on your machine; continuous memory runs in the cloud; reasoning stays in your own AI client.",
    },
    {
      id: "local",
      label: "Local",
      badge: "0 cloud hops · local filesystem",
      accent: "#f66c6d",
      trace: '$ unicorn submit "UNIT A2" report.pdf --dry-run  ->  moodle-cli/core  ->  Moodle',
      detail: "Resolves Unit from enrolment, previews upload limits, waits for --yes or --final, and uploads straight from your laptop.",
    },
    {
      id: "memory",
      label: "Memory",
      badge: "CLI -> /mcp -> lossless ledger",
      accent: "#14a3a8",
      trace: "$ unicorn changes --since Tue  ->  POST /mcp changes_since(cursor)",
      detail: "Kernel operations need SQLite history, so the CLI calls /mcp and prints chronological diffs with Memory: and Next: hints.",
    },
    {
      id: "widget",
      label: "Widgets",
      badge: "OAuth 2.1 · SOUL.md · read-only sources",
      accent: "#5b5bd6",
      trace: "Claude / ChatGPT  ->  initialize (SOUL.md + 4 stores)  ->  ui://unicorn/plan-checklist",
      detail: "Every remote client opens briefed. Interactive cards update only unicorn state (save_plan, ack_briefs) and never write to sources.",
    },
    {
      id: "sync",
      label: "Sync",
      badge: "Deterministic · 0 model calls",
      accent: "#2e9e5b",
      trace: "Hourly scheduler  ->  /core clients + Tier-1  ->  5 primitives  ->  events + 07:00 digest",
      detail: "Pulls Moodle, Ed, OnTrack, Canvas, and scoped Gmail read-only, appends monotonic change events, and refreshes Units and buckets.",
    },
  ];

  useEffect(() => {
    if (!autoPlay) return;
    const order = ["overview", "local", "memory", "widget", "sync"];
    const timer = setInterval(() => {
      setMode((prev) => order[(order.indexOf(prev) + 1) % order.length]);
    }, 3400);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const active = modes.find((m) => m.id === mode) || modes[0];
  const isAll = mode === "overview";
  const lit = (keys) => isAll || keys.includes(mode);

  return (
    <div className="not-prose my-6 rounded-2xl border border-[#dddbd2] dark:border-white/10 bg-[#f5f4ef] dark:bg-[#0d0d12] p-4 sm:p-5 text-[#121212] dark:text-[#f4f3f7] font-sans">
      <style>{`
        @keyframes unicornFlowDash {
          to { stroke-dashoffset: -24; }
        }
        .unicorn-flow-line {
          stroke-dasharray: 5 5;
          animation: unicornFlowDash 0.9s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .unicorn-flow-line { animation: none; }
        }
      `}</style>

      {/* Header + interactive mode switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#dddbd2] dark:border-white/10">
        <div className="flex flex-wrap gap-1.5">
          {modes.map((m) => {
            const selected = m.id === mode;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setMode(m.id);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer border ${
                  selected
                    ? "bg-[#121212] text-[#f5f4ef] border-[#121212] dark:bg-[#f4f3f7] dark:text-[#121212] dark:border-[#f4f3f7]"
                    : "bg-white/80 dark:bg-white/5 text-[#55534d] dark:text-[#a1a0ad] border-[#dddbd2] dark:border-white/10 hover:text-[#121212] dark:hover:text-white"
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setAutoPlay((v) => !v)}
          className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer border ${
            autoPlay
              ? "bg-[#14a3a8]/15 text-[#0f7e82] dark:text-[#46d1d3] border-[#14a3a8]/40"
              : "bg-transparent text-[#7c7a73] dark:text-[#8b8a97] border-[#dddbd2] dark:border-white/10 hover:text-[#121212] dark:hover:text-white"
          }`}
        >
          {autoPlay ? "Pause" : "Auto tour"}
        </button>
      </div>

      {/* Tier 1: Bring Your Own Agent */}
      <div className="mt-4">
        <div className="text-[11px] font-mono uppercase tracking-wider text-[#7c7a73] dark:text-[#8b8a97] mb-2">
          1 · Bring your own agent (reasoning runs here)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div
            className={`rounded-xl border p-3 transition-all duration-300 ${
              lit(["local", "memory"])
                ? "bg-white dark:bg-[#15151c] border-[#121212]/20 dark:border-white/20 opacity-100 shadow-sm"
                : "bg-white/40 dark:bg-[#101016]/60 border-[#dddbd2]/60 dark:border-white/5 opacity-35"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold">Terminal agents</span>
              <span className="h-2 w-2 rounded-full bg-[#f66c6d]" />
            </div>
            <div className="mt-1 text-xs text-[#55534d] dark:text-[#9a99a6]">
              Claude Code · Codex · Cursor
            </div>
          </div>
          <div
            className={`rounded-xl border p-3 transition-all duration-300 ${
              lit(["widget"])
                ? "bg-white dark:bg-[#15151c] border-[#121212]/20 dark:border-white/20 opacity-100 shadow-sm"
                : "bg-white/40 dark:bg-[#101016]/60 border-[#dddbd2]/60 dark:border-white/5 opacity-35"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold">Web & mobile AI</span>
              <span className="h-2 w-2 rounded-full bg-[#5b5bd6]" />
            </div>
            <div className="mt-1 text-xs text-[#55534d] dark:text-[#9a99a6]">
              claude.ai · ChatGPT · Cowork
            </div>
          </div>
          <div
            className={`rounded-xl border p-3 transition-all duration-300 ${
              lit([])
                ? "bg-white dark:bg-[#15151c] border-[#121212]/20 dark:border-white/20 opacity-100 shadow-sm"
                : "bg-white/40 dark:bg-[#101016]/60 border-[#dddbd2]/60 dark:border-white/5 opacity-35"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold">Student browser</span>
              <span className="h-2 w-2 rounded-full bg-[#14a3a8]" />
            </div>
            <div className="mt-1 text-xs text-[#55534d] dark:text-[#9a99a6]">
              Inspect · Regroup · Sticky Undo
            </div>
          </div>
        </div>
      </div>

      {/* Animated connector rail 1 */}
      <div className="my-1 flex items-center justify-center">
        <svg viewBox="0 0 640 32" className="w-full h-8 overflow-visible" aria-hidden="true">
          <path
            id="u-r1-local"
            d="M 108 2 L 108 30"
            fill="none"
            stroke={lit(["local", "memory"]) ? "#f66c6d" : "#9a99a6"}
            strokeWidth={lit(["local", "memory"]) ? "2" : "1"}
            opacity={lit(["local", "memory"]) ? "0.95" : "0.22"}
            className={lit(["local", "memory"]) ? "unicorn-flow-line" : ""}
          />
          {lit(["local", "memory"]) && (
            <circle r="3" fill="#f66c6d">
              <animateMotion dur="1.4s" repeatCount="indefinite" path="M 108 2 L 108 30" />
            </circle>
          )}
          <path
            d="M 320 2 C 320 16, 430 16, 430 30"
            fill="none"
            stroke={lit(["widget"]) ? "#5b5bd6" : "#9a99a6"}
            strokeWidth={lit(["widget"]) ? "2" : "1"}
            opacity={lit(["widget"]) ? "0.95" : "0.22"}
            className={lit(["widget"]) ? "unicorn-flow-line" : ""}
          />
          {lit(["widget"]) && (
            <circle r="3" fill="#5b5bd6">
              <animateMotion dur="1.6s" repeatCount="indefinite" path="M 320 2 C 320 16, 430 16, 430 30" />
            </circle>
          )}
          <path
            d="M 535 2 L 535 30"
            fill="none"
            stroke={isAll ? "#14a3a8" : "#9a99a6"}
            strokeWidth={isAll ? "1.5" : "1"}
            opacity={isAll ? "0.85" : "0.22"}
            className={isAll ? "unicorn-flow-line" : ""}
          />
        </svg>
      </div>

      {/* Tier 2: Two Execution Localities */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 relative">
        {/* Local Host */}
        <div
          className={`rounded-xl border p-3.5 transition-all duration-300 ${
            lit(["local", "memory"])
              ? "bg-[#ecebe4]/80 dark:bg-[#14141c] border-[#121212]/25 dark:border-white/20 opacity-100"
              : "bg-[#ecebe4]/35 dark:bg-[#111118]/50 border-[#dddbd2]/50 dark:border-white/5 opacity-35"
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-semibold">Local host (zero cloud required)</span>
            <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-white/80 dark:bg-white/10 text-[#55534d] dark:text-[#b5b4c2] whitespace-nowrap">
              in-process
            </span>
          </div>
          <div className="space-y-2">
            <div className="rounded-lg bg-white dark:bg-[#1b1b24] border border-[#dddbd2] dark:border-white/10 p-2.5">
              <div className="text-xs font-semibold font-mono">unicorn CLI + SKILL.md</div>
              <div className="mt-1 text-xs text-[#55534d] dark:text-[#9a99a6] leading-relaxed">
                Layer 1 Unit verbs (<code className="text-[11px]">due</code>, <code className="text-[11px]">grades</code>, <code className="text-[11px]">submit</code>) + Layer 2 namespaces (<code className="text-[11px]">moodle</code>, <code className="text-[11px]">ed</code>, <code className="text-[11px]">ontrack</code>)
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-white/85 dark:bg-[#1b1b24]/80 border border-[#dddbd2] dark:border-white/10 p-2">
                <div className="text-[11px] font-semibold">Operation registry</div>
                <div className="text-[11px] text-[#55534d] dark:text-[#9a99a6] mt-0.5">Source + Kernel catalog</div>
              </div>
              <div className="rounded-lg bg-white/85 dark:bg-[#1b1b24]/80 border border-[#dddbd2] dark:border-white/10 p-2">
                <div className="text-[11px] font-semibold">Local FS & auth</div>
                <div className="text-[11px] text-[#55534d] dark:text-[#9a99a6] mt-0.5">submit · download</div>
              </div>
            </div>
          </div>
          {mode === "memory" && (
            <div className="mt-2.5 flex items-center gap-2 rounded-lg bg-[#14a3a8]/12 border border-[#14a3a8]/35 px-2.5 py-1.5 text-[11px] font-mono text-[#0d7377] dark:text-[#46d1d3]">
              <span>Kernel Ops route right -&gt; POST /mcp</span>
            </div>
          )}
        </div>

        {/* Cloud Memory Layer */}
        <div
          className={`rounded-xl border p-3.5 transition-all duration-300 ${
            lit(["memory", "widget", "sync"])
              ? "bg-[#ecebe4]/80 dark:bg-[#14141c] border-[#121212]/25 dark:border-white/20 opacity-100"
              : "bg-[#ecebe4]/35 dark:bg-[#111118]/50 border-[#dddbd2]/50 dark:border-white/5 opacity-35"
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-semibold">Cloud memory layer (zero LLM)</span>
            <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-white/80 dark:bg-white/10 text-[#55534d] dark:text-[#b5b4c2] whitespace-nowrap">
              Worker / Node
            </span>
          </div>
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <div
                className={`rounded-lg bg-white dark:bg-[#1b1b24] border p-2 transition-colors ${
                  mode === "widget" || mode === "memory"
                    ? "border-[#5b5bd6]"
                    : "border-[#dddbd2] dark:border-white/10"
                }`}
              >
                <div className="text-[11px] font-semibold font-mono">MCP Door (/mcp)</div>
                <div className="text-[11px] text-[#55534d] dark:text-[#9a99a6] mt-0.5">
                  SOUL.md · 16 tools · 7 playbooks · 6 widgets
                </div>
              </div>
              <div className="rounded-lg bg-white dark:bg-[#1b1b24] border border-[#dddbd2] dark:border-white/10 p-2">
                <div className="text-[11px] font-semibold font-mono">Pearl & Ink (/panel)</div>
                <div className="text-[11px] text-[#55534d] dark:text-[#9a99a6] mt-0.5">
                  30d audit log · Sticky Undo · Units
                </div>
              </div>
            </div>
            <div
              className={`rounded-lg bg-white dark:bg-[#1b1b24] border p-2.5 transition-colors ${
                mode === "sync" || mode === "memory"
                  ? "border-[#14a3a8]"
                  : "border-[#dddbd2] dark:border-white/10"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold">SQLite / D1 Kernel</span>
                <span className="text-[11px] font-mono text-[#14a3a8] dark:text-[#46d1d3] whitespace-nowrap">hourly · read-only</span>
              </div>
              <div className="mt-1 text-xs text-[#55534d] dark:text-[#9a99a6]">
                5 primitives · lossless events · derived Units · 4 bounded memory stores
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated connector rail 2 */}
      <div className="my-1 flex items-center justify-center">
        <svg viewBox="0 0 640 32" className="w-full h-8 overflow-visible" aria-hidden="true">
          <path
            d="M 160 2 L 160 30"
            fill="none"
            stroke={lit(["local"]) ? "#f66c6d" : "#9a99a6"}
            strokeWidth={lit(["local"]) ? "2" : "1"}
            opacity={lit(["local"]) ? "0.95" : "0.22"}
            className={lit(["local"]) ? "unicorn-flow-line" : ""}
          />
          {lit(["local"]) && (
            <circle r="3" fill="#f66c6d">
              <animateMotion dur="1.4s" repeatCount="indefinite" path="M 160 2 L 160 30" />
            </circle>
          )}
          <path
            d="M 480 2 L 480 30"
            fill="none"
            stroke={lit(["sync"]) ? "#2e9e5b" : "#9a99a6"}
            strokeWidth={lit(["sync"]) ? "2" : "1"}
            opacity={lit(["sync"]) ? "0.95" : "0.22"}
            className={lit(["sync"]) ? "unicorn-flow-line" : ""}
          />
          {lit(["sync"]) && (
            <circle r="3" fill="#2e9e5b">
              <animateMotion dur="1.4s" repeatCount="indefinite" path="M 480 30 L 480 2" />
            </circle>
          )}
        </svg>
      </div>

      {/* Tier 3: Upstream Source Cores */}
      <div>
        <div className="text-[11px] font-mono uppercase tracking-wider text-[#7c7a73] dark:text-[#8b8a97] mb-2">
          3 · Single upstream implementation (/core packages & ingest feeds)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {[
            { name: "moodle-cli/core", sub: "Client · Catalog · Auth", dot: "#f66c6d", on: lit(["local", "sync"]) },
            { name: "edstem-cli/core", sub: "Client · Catalog · Auth", dot: "#e0b020", on: lit(["local", "sync"]) },
            { name: "ontrack/core", sub: "Client · Catalog · Auth", dot: "#fa9947", on: lit(["local", "sync"]) },
            { name: "Canvas & Gmail", sub: "Cloud read-only ingest", dot: "#67d283", on: lit(["sync"]) },
          ].map((s) => (
            <div
              key={s.name}
              className={`rounded-xl border px-3 py-2.5 transition-all duration-300 ${
                s.on
                  ? "bg-white dark:bg-[#15151c] border-[#121212]/20 dark:border-white/20 opacity-100 shadow-sm"
                  : "bg-white/40 dark:bg-[#101016]/60 border-[#dddbd2]/60 dark:border-white/5 opacity-35"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: s.dot }} />
                <span className="text-xs font-mono font-semibold">{s.name}</span>
              </div>
              <div className="mt-1 text-[11px] text-[#55534d] dark:text-[#9a99a6]">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Trace Footer */}
      <div className="mt-4 rounded-xl bg-[#121212] dark:bg-[#050507] text-[#f5f4ef] px-3.5 py-3 border border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-[#46d1d3] break-all">{active.trace}</span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/10 text-white/80 shrink-0">
            {active.badge}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-white/70 leading-relaxed m-0">{active.detail}</p>
      </div>
    </div>
  );
};

export const UnicornDataComposer = () => {
  const [selectedSource, setSelectedSource] = useState("all");

  const sources = [
    {
      id: "moodle",
      name: "Moodle",
      shortName: "Moodle",
      color: "#f66c6d",
      raw: "Assignment 2 · due Fri 23:55 · status: draft · mark: 17.5/20",
      primitives: ["temporal", "state", "scalar"],
      bucket: "UNIT/assignment-2",
      labeledBy: "structure",
      event: "deadline.changed",
    },
    {
      id: "ed",
      name: "Ed Discussion",
      shortName: "Ed",
      color: "#e0b020",
      raw: "Staff notice (#42): Assignment 2 rubric clarified [Category: Assignment 2]",
      primitives: ["actor", "relation"],
      bucket: "UNIT/assignment-2",
      labeledBy: "structure",
      event: "notice.posted",
    },
    {
      id: "ontrack",
      name: "OnTrack",
      shortName: "OnTrack",
      color: "#fa9947",
      raw: "Task 3.2 · state: Ready for Feedback · UNIT enrolment match",
      primitives: ["state", "temporal"],
      bucket: "UNIT/task-3-2",
      labeledBy: "structure",
      event: "state.changed",
    },
    {
      id: "gmail",
      name: "Gmail",
      shortName: "Gmail",
      color: "#67d283",
      raw: "Re: UNIT Assignment 2 extension granted until Monday 17:00",
      primitives: ["relation", "actor"],
      bucket: "unlabeled -> triage",
      labeledBy: "triage | client",
      event: "item.added",
    },
  ];

  const primitives = [
    { id: "temporal", label: "temporal", desc: "due_at -> timeline & due diffs" },
    { id: "state", label: "state", desc: "status -> state diffs" },
    { id: "relation", label: "relation", desc: "threads & course joins" },
    { id: "actor", label: "actor", desc: "staff vs peer notices" },
    { id: "scalar", label: "scalar", desc: "marks -> grade bands" },
  ];

  const activeSources = selectedSource === "all" ? sources : sources.filter((s) => s.id === selectedSource);
  const activePrimitives = new Set(activeSources.flatMap((s) => s.primitives));

  return (
    <div className="not-prose my-6 rounded-2xl border border-[#dddbd2] dark:border-white/10 bg-[#f5f4ef] dark:bg-[#0d0d12] p-4 sm:p-5 text-[#121212] dark:text-[#f4f3f7] font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#dddbd2] dark:border-white/10">
        <div>
          <div className="text-xs font-semibold">Interactive data composition pipeline</div>
          <div className="text-xs text-[#55534d] dark:text-[#9a99a6]">
            Select one source or combine all four to trace how unicorn joins them under one Unit.
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedSource("all")}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer border transition-colors ${
              selectedSource === "all"
                ? "bg-[#121212] text-[#f5f4ef] border-[#121212] dark:bg-[#f4f3f7] dark:text-[#121212] dark:border-[#f4f3f7]"
                : "bg-white dark:bg-white/5 text-[#55534d] dark:text-[#a1a0ad] border-[#dddbd2] dark:border-white/10"
            }`}
          >
            All combined
          </button>
          {sources.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedSource(s.id)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer border transition-colors ${
                selectedSource === s.id
                  ? "bg-[#121212] text-[#f5f4ef] border-[#121212] dark:bg-[#f4f3f7] dark:text-[#121212] dark:border-[#f4f3f7]"
                  : "bg-white dark:bg-white/5 text-[#55534d] dark:text-[#a1a0ad] border-[#dddbd2] dark:border-white/10"
              }`}
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
              {s.name}
            </button>
          ))}
        </div>
      </div>

      {/* Step 1: Raw source records */}
      <div className="mt-4">
        <div className="text-[11px] font-mono uppercase tracking-wider text-[#7c7a73] dark:text-[#8b8a97] mb-2">
          Step 1 · Heterogeneous source records (noise counters stripped)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {sources.map((s) => {
            const on = selectedSource === "all" || selectedSource === s.id;
            return (
              <div
                key={s.id}
                onClick={() => setSelectedSource(selectedSource === s.id ? "all" : s.id)}
                className={`rounded-xl border p-2.5 cursor-pointer transition-all duration-200 ${
                  on
                    ? "bg-white dark:bg-[#15151c] border-[#121212]/20 dark:border-white/15 opacity-100"
                    : "bg-white/40 dark:bg-white/5 border-transparent opacity-30"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                    {s.name}
                  </span>
                  <span className="text-[11px] font-mono text-[#7c7a73] dark:text-[#8b8a97]">{s.labeledBy}</span>
                </div>
                <div className="mt-1 text-xs text-[#55534d] dark:text-[#b0afbc] leading-snug">{s.raw}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step 2: Five irreducible primitives */}
      <div className="mt-4">
        <div className="text-[11px] font-mono uppercase tracking-wider text-[#7c7a73] dark:text-[#8b8a97] mb-2">
          Step 2 · Dynamic facet bindings onto five finite primitives
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {primitives.map((p) => {
            const on = activePrimitives.has(p.id);
            return (
              <div
                key={p.id}
                className={`rounded-xl border p-2.5 transition-all duration-200 ${
                  on
                    ? "bg-white dark:bg-[#15151c] border-[#14a3a8] shadow-sm opacity-100"
                    : "bg-white/40 dark:bg-white/5 border-[#dddbd2]/60 dark:border-white/5 opacity-35"
                }`}
              >
                <div className="text-xs font-mono font-semibold text-[#0f7e82] dark:text-[#46d1d3]">{p.label}</div>
                <div className="mt-1 text-[11px] text-[#55534d] dark:text-[#9a99a6] leading-snug">{p.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step 3 & 4: Derived Unit + Lossless Event Ledger */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-xl border border-[#dddbd2] dark:border-white/10 bg-white dark:bg-[#15151c] p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold whitespace-nowrap">Step 3 · Unit</span>
            <span className="text-[11px] font-mono text-[#5b5bd6] dark:text-[#9b9bf8] whitespace-nowrap">course("UNIT")</span>
          </div>
          <div className="mt-2 space-y-1.5">
            {activeSources.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between gap-2 rounded-lg bg-[#f5f4ef] dark:bg-white/5 px-2.5 py-1.5 text-xs"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] whitespace-nowrap">
                  <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                  {s.bucket}
                </span>
                <span className="text-[11px] text-[#7c7a73] dark:text-[#8b8a97] shrink-0">{s.shortName}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#dddbd2] dark:border-white/10 bg-[#121212] dark:bg-[#050507] text-[#f5f4ef] p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold whitespace-nowrap">Step 4 · Events</span>
            <span className="text-[11px] font-mono text-[#46d1d3] whitespace-nowrap">cursor 418 -&gt; {418 + activeSources.length}</span>
          </div>
          <div className="mt-2 space-y-1.5 font-mono text-[11px]">
            {activeSources.map((s, idx) => (
              <div key={s.id} className="flex items-center justify-between gap-2 border-b border-white/10 pb-1 last:border-b-0 last:pb-0">
                <span className="text-white/50 shrink-0">#{419 + idx}</span>
                <span className="text-[#46d1d3] flex-1 whitespace-nowrap">{s.event}</span>
                <span className="text-white/60 shrink-0">{s.shortName}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const UnicornCollaborationLoop = () => {
  const [tab, setTab] = useState("sticky");
  const [stage, setStage] = useState(0); // 0: written, 1: undone, 2: next session refused
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (stage !== 1) return;
    const t = setTimeout(() => setStage(2), 900);
    return () => clearTimeout(t);
  }, [stage]);

  const wrongEntry = "UNIT weekly quizzes are worth 20%.";
  const sessionSteps = [
    {
      title: "1. Initialize",
      actor: "Any MCP client -> /mcp",
      wire: "instructions: SOUL.md + frozen memory snapshot (user, notes, term, corrections, rejections)",
      note: "Claude, ChatGPT, and Cursor open with identical rules and preferences before the first prompt.",
    },
    {
      title: "2. Tool call + nudges",
      actor: "upcoming({ days: 7 })",
      wire: '3 due in 7 days\nMemory: 1 NOTES entry is over 21 days old.\nNext: course({ code: "UNIT" }) · run_playbook({ name: "weekly-plan" })',
      note: "Every door tool closes with Memory: and Next: lines steering follow-up hygiene.",
    },
    {
      title: "3. Interactive widget",
      actor: "ui://unicorn/plan-checklist",
      wire: "Student ticks task -> save_plan() with stale-line check -> advisory ui/update-model-context",
      note: "Widgets write only to unicorn state, never to Moodle, Ed, OnTrack, Canvas, or Gmail.",
    },
    {
      title: "4. Panel audit & override",
      actor: "/panel/activity + /panel/memory",
      wire: "Logged: Claude · save_plan · 61ms  |  Human move locks labeled_by='client'  |  Undo locks rejected:true",
      note: "Every call stays visible for 30 days. Your edits and undos override every future session.",
    },
  ];

  return (
    <div className="not-prose my-6 rounded-2xl border border-[#dddbd2] dark:border-white/10 bg-[#f5f4ef] dark:bg-[#0d0d12] p-4 sm:p-5 text-[#121212] dark:text-[#f4f3f7] font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#dddbd2] dark:border-white/10">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setTab("sticky")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer border transition-colors ${
              tab === "sticky"
                ? "bg-[#121212] text-[#f5f4ef] border-[#121212] dark:bg-[#f4f3f7] dark:text-[#121212] dark:border-[#f4f3f7]"
                : "bg-white dark:bg-white/5 text-[#55534d] dark:text-[#a1a0ad] border-[#dddbd2] dark:border-white/10"
            }`}
          >
            Try Sticky Undo
          </button>
          <button
            type="button"
            onClick={() => setTab("session")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer border transition-colors ${
              tab === "session"
                ? "bg-[#121212] text-[#f5f4ef] border-[#121212] dark:bg-[#f4f3f7] dark:text-[#121212] dark:border-[#f4f3f7]"
                : "bg-white dark:bg-white/5 text-[#55534d] dark:text-[#a1a0ad] border-[#dddbd2] dark:border-white/10"
            }`}
          >
            Session & widget loop
          </button>
        </div>
        <span className="text-[11px] font-mono text-[#7c7a73] dark:text-[#8b8a97]">
          {tab === "sticky" ? "Interactive /panel/memory demo" : "4-step agent protocol"}
        </span>
      </div>

      {tab === "sticky" ? (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Four bounded stores */}
          <div className="rounded-xl border border-[#dddbd2] dark:border-white/10 bg-white dark:bg-[#15151c] p-3.5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#7c7a73] dark:text-[#8b8a97] mb-3">
              Four bounded stores (&lt;= 4k tokens total)
            </div>
            <div className="space-y-2.5 text-xs">
              <div>
                <div className="font-semibold text-[#55534d] dark:text-[#9a99a6]">user (1,400 chars)</div>
                <div className="mt-0.5">Works Tue & Thu evenings. Prefers short checklists.</div>
              </div>
              <div>
                <div className="font-semibold text-[#55534d] dark:text-[#9a99a6]">notes (2,200 chars)</div>
                <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                  <span>Ask tutor about lab swap.</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#f4cd4b]/25 text-[#8a6300] dark:text-[#f4cd4b]">
                    27d stale
                  </span>
                </div>
              </div>
              <div>
                <div className="font-semibold text-[#55534d] dark:text-[#9a99a6]">term (1,000 chars · kernel)</div>
                <div className="mt-0.5 font-mono text-[11px]">Unit A, Unit B, Unit C, Unit D</div>
              </div>
              <div>
                <div className="font-semibold text-[#55534d] dark:text-[#9a99a6]">corrections (1,400 chars)</div>
                <div className="mt-0.5 space-y-1">
                  <div>Attendance is a hurdle, zero grade weight.</div>
                  {stage === 0 && (
                    <div className="rounded bg-[#e5484d]/10 border border-[#e5484d]/30 px-2 py-1 text-[#b82d32] dark:text-[#ff8084]">
                      {wrongEntry}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Audit feed + Undo trigger */}
          <div className="rounded-xl border border-[#dddbd2] dark:border-white/10 bg-[#ecebe4]/70 dark:bg-[#14141c] p-3.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#7c7a73] dark:text-[#8b8a97]">
                  30-day Changes feed
                </span>
                {stage > 0 && (
                  <button
                    type="button"
                    onClick={() => setStage(0)}
                    className="text-xs font-mono text-[#5b5bd6] dark:text-[#9b9bf8] hover:underline cursor-pointer bg-transparent border-0"
                  >
                    Reset demo
                  </button>
                )}
              </div>

              <div className="space-y-2.5 text-xs">
                {stage === 2 && (
                  <div className="rounded-lg border border-[#e5484d]/40 bg-[#e5484d]/10 p-2.5">
                    <div className="font-semibold text-[#c73439] dark:text-[#ff8084]">
                      Claude · next session · REFUSED
                    </div>
                    <div className="mt-0.5 text-[#55534d] dark:text-[#c7c6d1]">
                      Attempted <code className="text-[11px]">memory(add)</code> for that line. Blocked by <code className="text-[11px]">rejected: true</code>.
                    </div>
                  </div>
                )}

                <div className="rounded-lg bg-white dark:bg-[#1b1b24] border border-[#dddbd2] dark:border-white/10 p-2.5 flex items-start justify-between gap-2">
                  <div>
                    <div className="font-semibold">
                      ChatGPT <span className="font-normal text-[#7c7a73] dark:text-[#8b8a97]">· yesterday</span>
                    </div>
                    <div className={`mt-0.5 ${stage > 0 ? "line-through text-[#7c7a73] dark:text-[#8b8a97]" : ""}`}>
                      {wrongEntry}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#7c7a73] dark:text-[#8b8a97]">
                      Reason: read an archived thread from last year.
                    </div>
                  </div>
                  {stage === 0 ? (
                    <button
                      type="button"
                      onClick={() => setStage(1)}
                      className="shrink-0 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#121212] text-[#f5f4ef] dark:bg-[#f4f3f7] dark:text-[#121212] cursor-pointer border-0"
                    >
                      Undo
                    </button>
                  ) : (
                    <span className="shrink-0 px-2 py-0.5 rounded font-mono text-[10px] bg-[#e5484d]/15 text-[#c73439] dark:text-[#ff8084]">
                      rejected: true
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-3 pt-2.5 border-t border-[#dddbd2] dark:border-white/10 text-xs text-[#55534d] dark:text-[#9a99a6]">
              {stage === 0
                ? "Click Undo to remove the wrong entry and test what happens in the next AI session."
                : stage === 1
                ? "Removed entry, logged rejected: true, started 24h reload nudge..."
                : "Sticky Undo holds for 30 days across every connected AI app. Click Reset demo to replay."}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mb-3">
            {sessionSteps.map((s, i) => (
              <button
                key={s.title}
                type="button"
                onClick={() => setStep(i)}
                className={`text-left px-2.5 py-2 rounded-xl border text-xs font-medium cursor-pointer transition-colors ${
                  step === i
                    ? "bg-white dark:bg-[#1b1b24] border-[#5b5bd6] text-[#121212] dark:text-white"
                    : "bg-white/50 dark:bg-white/5 border-[#dddbd2] dark:border-white/10 text-[#55534d] dark:text-[#9a99a6]"
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>
          <div className="rounded-xl bg-[#121212] dark:bg-[#050507] text-[#f5f4ef] p-3.5 border border-white/10">
            <div className="text-[11px] font-mono text-[#9b9bf8]">{sessionSteps[step].actor}</div>
            <pre className="mt-2 text-xs font-mono text-[#46d1d3] whitespace-pre-wrap leading-relaxed m-0 bg-transparent p-0 border-0">
              {sessionSteps[step].wire}
            </pre>
            <p className="mt-2.5 text-xs text-white/75 m-0">{sessionSteps[step].note}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export const UnicornTrustStages = () => {
  const [stage, setStage] = useState("worker");

  const stages = {
    local: {
      title: "Stage 1 · Local CLI",
      cmd: "npm install -g unicorn && unicorn auth",
      custody: "Device only",
      storage: "Local auth store + filesystem",
      guards: [
        { k: "Zero cloud hop", v: "Live reads, submit, and download talk straight to Moodle, Ed, and OnTrack." },
        { k: "Staged writes", v: "--dry-run previews upload limits before --yes or --final executes." },
        { k: "Zero account required", v: "Works on day one without a Cloudflare account or hosted server." },
      ],
    },
    worker: {
      title: "Stage 2A · Worker",
      cmd: "unicorn setup",
      custody: "Your free Cloudflare account",
      storage: "Single-user D1 + KV for OAuth",
      guards: [
        { k: "Outbound SSRF lock", v: "Every outbound Worker fetch rejects private RFC 1918 and loopback addresses." },
        { k: "Env-first secrets", v: "Worker secrets win over encrypted D1 values; manifests see only PLUGIN_SECRET_*." },
        { k: "SQL tokenizer guard", v: "Custom tools allow one SELECT/WITH over 5 views, max 6 refs, paren-depth proof, LIMIT 200." },
        { k: "Okta & Access hygiene", v: "Email sign-in scopes to /login/access alone; rejected Okta hashes halt retries." },
      ],
    },
    hosted: {
      title: "Stage 2B · Hosted",
      cmd: "docker compose up -d",
      custody: "Operator Node 22.19+ host (Docker + Caddy)",
      storage: "control.sqlite + tenants/<id>.sqlite",
      guards: [
        { k: "One SQLite file per student", v: "Structural isolation ensures user SQL tools cannot cross tenant boundaries." },
        { k: "Per-student derived keys", v: "Credentials encrypt under per-tenant keys derived from UNICORN_SECRET." },
        { k: "DCR + rotatable PATs", v: "Pop-up OAuth and personal access tokens; /mcp/admin and URL CIMD stay disabled." },
      ],
    },
  };

  const cur = stages[stage];

  return (
    <div className="not-prose my-6 rounded-2xl border border-[#dddbd2] dark:border-white/10 bg-[#f5f4ef] dark:bg-[#0d0d12] p-4 sm:p-5 text-[#121212] dark:text-[#f4f3f7] font-sans">
      <div className="flex flex-wrap gap-1.5 pb-3.5 border-b border-[#dddbd2] dark:border-white/10">
        {Object.entries(stages).map(([id, item]) => (
          <button
            key={id}
            type="button"
            onClick={() => setStage(id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer border transition-colors ${
              stage === id
                ? "bg-[#121212] text-[#f5f4ef] border-[#121212] dark:bg-[#f4f3f7] dark:text-[#121212] dark:border-[#f4f3f7]"
                : "bg-white dark:bg-white/5 text-[#55534d] dark:text-[#a1a0ad] border-[#dddbd2] dark:border-white/10"
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="rounded-xl bg-white dark:bg-[#15151c] border border-[#dddbd2] dark:border-white/10 p-3">
          <div className="text-[11px] font-mono text-[#7c7a73] dark:text-[#8b8a97]">Start command</div>
          <div className="mt-1 font-mono font-semibold text-[#14a3a8] dark:text-[#46d1d3]">{cur.cmd}</div>
        </div>
        <div className="rounded-xl bg-white dark:bg-[#15151c] border border-[#dddbd2] dark:border-white/10 p-3">
          <div className="text-[11px] font-mono text-[#7c7a73] dark:text-[#8b8a97]">Credential custody</div>
          <div className="mt-1 font-medium">{cur.custody}</div>
        </div>
        <div className="rounded-xl bg-white dark:bg-[#15151c] border border-[#dddbd2] dark:border-white/10 p-3">
          <div className="text-[11px] font-mono text-[#7c7a73] dark:text-[#8b8a97]">Storage boundary</div>
          <div className="mt-1 font-mono text-[11px]">{cur.storage}</div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
        {cur.guards.map((g) => (
          <div
            key={g.k}
            className="rounded-xl bg-white/90 dark:bg-[#15151c] border border-[#dddbd2] dark:border-white/10 p-3"
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold">
              <span className="h-2 w-2 rounded-full bg-[#2e9e5b] shrink-0" />
              {g.k}
            </div>
            <div className="mt-1 text-xs text-[#55534d] dark:text-[#9a99a6] leading-relaxed">{g.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
