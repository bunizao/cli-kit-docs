// Shared look for every unicorn diagram. Two inks carry meaning everywhere:
// ink (near-black) = runs on your computer, blue = runs in your cloud.
export const UD_CSS = `
.ud {
  --ud-paper: #f5f5f5;
  --ud-node: #ffffff;
  --ud-ink: #0a0a0a;
  --ud-muted: #6b6b70;
  --ud-line: #cfcfd2;
  --ud-rule: #e5e5e5;
  --ud-wash: #ececec;
  --ud-cloud: #2d4fd7;
  --ud-cloud-wash: #e8ecfb;
  --ud-ease: cubic-bezier(0.23, 1, 0.32, 1);
  position: relative;
  margin: 1.5rem 0;
  padding: 14px 20px 20px;
  border-radius: 16px;
  background: var(--ud-paper);
  color: var(--ud-ink);
  font-size: 14px;
  line-height: 1.5;
  container-type: inline-size;
  -webkit-font-smoothing: antialiased;
}
.dark .ud {
  --ud-paper: #141414;
  --ud-node: #1c1c1c;
  --ud-ink: #ededed;
  --ud-muted: #97979c;
  --ud-line: #3b3b40;
  --ud-rule: #2a2a2e;
  --ud-wash: #1c1c1c;
  --ud-cloud: #8ea4ff;
  --ud-cloud-wash: #1c2136;
}
.ud *, .ud *::before, .ud *::after { box-sizing: border-box; }
.ud code, .ud .ud-mono {
  font-family: "Paper Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.9em;
  background: none;
  padding: 0;
  border: 0;
  color: inherit;
}
.ud p { margin: 0; }
.ud button { font: inherit; color: inherit; }

.ud-tabs { display: flex; flex-wrap: wrap; gap: 2px; margin: 0 -8px 10px; }
.ud-tab {
  appearance: none; border: 0; background: none; cursor: pointer;
  padding: 6px 10px; border-radius: 9px;
  font-size: 13.5px; font-weight: 500; color: var(--ud-muted);
  transition-property: color, background-color, box-shadow;
  transition-duration: 150ms;
}
.ud-tab:hover { color: var(--ud-ink); }
.ud-tab[aria-pressed="true"] {
  color: var(--ud-ink);
  background: var(--ud-node);
  box-shadow: 0 0 0 1px var(--ud-rule), 0 1px 2px rgba(0, 0, 0, 0.04);
}
.ud-tab:active { scale: 0.96; }
.ud :focus-visible { outline: 2px solid var(--ud-cloud); outline-offset: 2px; }

.ud-wide { display: block; }
.ud-narrow { display: none; }
@container (max-width: 560px) {
  .ud-wide { display: none; }
  .ud-narrow { display: block; }
}

/* Schematic */
.ud-svg { display: block; width: 100%; height: auto; overflow: visible; }
.ud-edge { fill: none; stroke-linecap: round; stroke-linejoin: round; }
.ud-draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: ud-draw 560ms var(--ud-ease) forwards; }
.ud-fade { opacity: 0; animation: ud-fade 180ms ease-out forwards; }
@keyframes ud-draw { to { stroke-dashoffset: 0; } }
@keyframes ud-fade { to { opacity: 1; } }
.ud-t { font-size: 12.5px; font-weight: 500; fill: var(--ud-ink); }
.ud-t.is-off { fill: var(--ud-muted); font-weight: 400; }
.ud-t-sub { font-size: 11.5px; fill: var(--ud-muted); }
.ud-t-mono { font-family: "Paper Mono", ui-monospace, Menlo, monospace; font-size: 12px; }
.ud-node { transition-property: stroke, fill; transition-duration: 200ms; }

.ud-caption { margin-top: 14px; max-width: 66ch; }
.ud-trace { display: block; margin-bottom: 4px; font-size: 12.5px; color: var(--ud-ink); overflow-wrap: anywhere; }
.ud-caption p { color: var(--ud-muted); font-size: 13.5px; text-wrap: pretty; }

/* Route strip (narrow schematic) */
.ud-strip { list-style: none; margin: 4px 0 0; padding: 0; }
.ud-strip li { position: relative; padding: 0 0 14px 22px; }
.ud-strip li::before {
  content: ""; position: absolute; left: 3px; top: 7px;
  width: 9px; height: 9px; border-radius: 50%;
  background: var(--ud-paper); border: 1.5px solid var(--ud-ink);
}
.ud-strip li::after {
  content: ""; position: absolute; left: 7px; top: 20px; bottom: 2px;
  width: 1.5px; background: var(--ud-line);
}
.ud-strip li:last-child { padding-bottom: 0; }
.ud-strip li:last-child::after { display: none; }
.ud-strip li[data-side="cloud"]::before { border-color: var(--ud-cloud); }
.ud-strip li[data-side="client"]::before { border-style: dashed; }
.ud-strip li[data-side="campus"]::before { background: var(--ud-ink); }
.ud-strip strong { display: block; font-size: 13.5px; font-weight: 500; }
.ud-strip span { display: block; font-size: 12px; color: var(--ud-muted); }
.ud-strip li[data-side="cloud"] span { color: var(--ud-cloud); }
.ud-groups { display: grid; gap: 10px; }
.ud-group { padding: 10px 12px; border-radius: 10px; background: var(--ud-wash); }
.ud-group[data-side="cloud"] { background: var(--ud-cloud-wash); }
.ud-group strong { display: block; font-size: 13.5px; font-weight: 600; }
.ud-group[data-side="cloud"] strong { color: var(--ud-cloud); }
.ud-group span { font-size: 13px; color: var(--ud-muted); }

/* Matrix */
.ud-mx { display: grid; gap: 2px; }
.ud-mx-row {
  appearance: none; border: 0; background: none; text-align: start; cursor: pointer; width: 100%;
  display: grid; grid-template-columns: minmax(0, 1fr) repeat(5, 58px) minmax(0, 0.85fr);
  align-items: center; column-gap: 0; padding: 10px 10px; margin: 0 -10px; width: calc(100% + 20px);
  border-radius: 10px;
  transition-property: background-color; transition-duration: 150ms;
}
.ud-mx-row:hover { background: var(--ud-wash); }
.ud-mx-row[aria-pressed="true"] { background: var(--ud-node); box-shadow: 0 0 0 1px var(--ud-rule); }
.ud-mx-head { cursor: default; padding-top: 0; padding-bottom: 6px; }
.ud-mx-head:hover { background: none; }
.ud-mx-col { text-align: center; }
.ud-mx-col b { display: block; font-size: 12px; font-weight: 500; }
.ud-mx-col span { display: block; font-size: 11px; color: var(--ud-muted); }
.ud-mx-src b { display: block; font-size: 13.5px; font-weight: 600; }
.ud-mx-src span { display: block; font-size: 12.5px; color: var(--ud-muted); line-height: 1.4; padding-inline-end: 12px; }
.ud-mx-out { font-size: 12.5px; padding-inline-start: 12px; }
.ud-mx-out span { display: block; color: var(--ud-muted); }
.ud-dot { display: block; margin: 0 auto; width: 4px; height: 4px; border-radius: 50%; background: var(--ud-line); }
.ud-dot.is-on { width: 10px; height: 10px; background: var(--ud-ink); }
.ud-mx.is-focused .ud-mx-row:not([aria-pressed="true"]):not(.ud-mx-head) { color: var(--ud-muted); }
.ud-mx.is-focused .ud-mx-row:not([aria-pressed="true"]) .ud-dot.is-on { background: var(--ud-line); }
.ud-mx-row[aria-pressed="true"] .ud-dot.is-on { background: var(--ud-cloud); }
.ud-mx-tags { display: none; }
@container (max-width: 560px) {
  .ud-mx-head { display: none; }
  .ud-mx-row { grid-template-columns: 1fr; row-gap: 6px; }
  .ud-mx-row > .ud-mx-cell { display: none; }
  .ud-mx-tags { display: block; font-size: 12px; }
  .ud-mx-out { padding-inline-start: 0; }
}
.ud-foot { margin-top: 12px; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; }
.ud-foot p { flex: 1 1 280px; color: var(--ud-muted); font-size: 13.5px; text-wrap: pretty; }
.ud-link {
  appearance: none; border: 0; background: none; padding: 0; cursor: pointer;
  font-size: 13px; font-weight: 500; color: var(--ud-cloud);
}
.ud-link:hover { text-decoration: underline; text-underline-offset: 3px; }

/* Memory + timeline */
.ud-two { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; }
@container (max-width: 560px) { .ud-two { grid-template-columns: 1fr; } }
.ud-sheet { padding: 14px 16px; border-radius: 12px; background: var(--ud-node); box-shadow: 0 0 0 1px var(--ud-rule); }
.ud-sheet h4 { margin: 0 0 10px; font-size: 13.5px; font-weight: 600; }
.ud-sheet h4 span { font-weight: 400; color: var(--ud-muted); }
.ud-store + .ud-store { margin-top: 10px; }
.ud-store-head { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; color: var(--ud-muted); }
.ud-store-head code { color: var(--ud-ink); }
.ud-store p { font-size: 13.5px; }
.ud-store .ud-age { color: var(--ud-muted); font-size: 12px; }
.ud-wrong { transition-property: color; transition-duration: 200ms; }
.ud-wrong.is-gone { color: var(--ud-muted); text-decoration: line-through; text-decoration-thickness: 1px; }
.ud-time { list-style: none; margin: 0; padding: 2px 0 0; }
.ud-time > li { position: relative; padding: 0 0 16px 24px; }
.ud-time > li::before {
  content: ""; position: absolute; left: 2px; top: 6px; width: 11px; height: 11px; border-radius: 50%;
  border: 1.5px solid var(--ud-line); background: var(--ud-paper);
  transition-property: border-color, background-color; transition-duration: 200ms;
}
.ud-time > li::after { content: ""; position: absolute; left: 7px; top: 21px; bottom: 3px; width: 1.5px; background: var(--ud-rule); }
.ud-time > li:last-child { padding-bottom: 0; }
.ud-time > li:last-child::after { display: none; }
.ud-time > li.is-done::before { border-color: var(--ud-ink); background: var(--ud-ink); }
.ud-time > li.is-now::before { border-color: var(--ud-cloud); }
.ud-time-when { display: block; font-size: 12px; color: var(--ud-muted); }
.ud-time p { font-size: 13.5px; text-wrap: pretty; }
.ud-time p + p { margin-top: 2px; }
.ud-time .is-pending p { color: var(--ud-muted); }
.ud-quote { display: block; margin: 4px 0 2px; font-weight: 500; }
.ud-btn {
  appearance: none; border: 0; cursor: pointer; margin-top: 8px;
  padding: 6px 14px; border-radius: 9px;
  background: var(--ud-ink); color: var(--ud-paper) !important;
  font-size: 13px; font-weight: 500;
  transition-property: scale, opacity; transition-duration: 120ms;
}
.ud-btn:active { scale: 0.96; }
.ud-enter { animation: ud-enter 260ms var(--ud-ease) both; }
@keyframes ud-enter { from { opacity: 0; translate: 0 4px; } }

/* Steps */
.ud-steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; }
.ud-step-btn {
  appearance: none; border: 0; background: none; cursor: pointer; width: 100%;
  display: grid; grid-template-columns: 28px 1fr; align-items: baseline; text-align: start;
  padding: 8px 10px; border-radius: 10px;
  transition-property: background-color; transition-duration: 150ms;
}
.ud-step-btn:hover { background: var(--ud-wash); }
.ud-step-n { font-size: 12.5px; color: var(--ud-muted); font-variant-numeric: tabular-nums; }
.ud-step-title { font-size: 13.5px; font-weight: 500; }
.ud-step-title span { margin-inline-start: 8px; font-weight: 400; color: var(--ud-muted); font-size: 12.5px; }
.ud-step[data-open="true"] .ud-step-btn { background: var(--ud-node); box-shadow: 0 0 0 1px var(--ud-rule); border-radius: 10px 10px 0 0; }
.ud-step[data-open="true"] .ud-step-n { color: var(--ud-cloud); }
.ud-step-body { padding: 4px 10px 12px 38px; background: var(--ud-node); border-radius: 0 0 10px 10px; box-shadow: 0 0 0 1px var(--ud-rule); clip-path: inset(0 -1px -1px -1px); }
.ud-wire {
  margin: 0 0 8px; padding: 10px 12px; border-radius: 8px; background: var(--ud-paper);
  font-family: "Paper Mono", ui-monospace, Menlo, monospace; font-size: 12px; line-height: 1.6;
  white-space: pre-wrap; overflow-wrap: anywhere; color: var(--ud-ink);
}
.ud-step-body p { font-size: 13.5px; color: var(--ud-muted); text-wrap: pretty; }

/* Stages table */
.ud-table { display: grid; grid-template-columns: 116px repeat(3, minmax(0, 1fr)); }
.ud-table > * { padding: 10px 12px; font-size: 13.5px; }
.ud-fork { grid-column: 3 / 5; padding: 0 12px 6px; }
.ud-fork-line {
  display: block; height: 7px; margin-bottom: 4px;
  border: 1.5px solid var(--ud-line); border-bottom: 0; border-radius: 6px 6px 0 0;
}
.ud-fork span, .ud-fork-start { font-size: 12px; color: var(--ud-muted); }
.ud-fork-start { grid-column: 2; padding: 11px 12px 6px; align-self: end; }
.ud-rowhead { font-size: 12.5px; color: var(--ud-muted); border-top: 1px solid var(--ud-rule); }
.ud-cell { border-top: 1px solid var(--ud-rule); }
.ud-colhead { padding-top: 14px; }
.ud-colhead b { display: block; font-size: 14px; font-weight: 600; }
.ud-colhead span { display: block; font-size: 12px; color: var(--ud-muted); }
.ud-colhead.is-cloud b { color: var(--ud-cloud); }
.ud-guards { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.ud-guards b { display: block; font-weight: 500; font-size: 13px; }
.ud-guards span { display: block; color: var(--ud-muted); font-size: 12.5px; line-height: 1.45; text-wrap: pretty; }
.ud-dl { margin: 6px 0 0; display: grid; gap: 12px; }
.ud-dl dt { font-size: 12px; color: var(--ud-muted); }
.ud-dl dd { margin: 2px 0 0; font-size: 13.5px; }

@media (prefers-reduced-motion: reduce) {
  .ud-draw, .ud-fade, .ud-enter { animation: none; stroke-dashoffset: 0; opacity: 1; }
  .ud-tab:active, .ud-btn:active { scale: none; }
}
`;

// Orthogonal path through points with rounded corners.
export const udPath = (pts, r = 7) => {
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1];
    const [x, y] = pts[i];
    const [nx, ny] = pts[i + 1];
    const l1 = Math.hypot(x - px, y - py);
    const l2 = Math.hypot(nx - x, ny - y);
    const rr = Math.min(r, l1 / 2, l2 / 2);
    const ax = x - ((x - px) / l1) * rr;
    const ay = y - ((y - py) / l1) * rr;
    const bx = x + ((nx - x) / l2) * rr;
    const by = y + ((ny - y) / l2) * rr;
    d += ` L ${ax} ${ay} Q ${x} ${y} ${bx} ${by}`;
  }
  const [lx, ly] = pts[pts.length - 1];
  return `${d} L ${lx} ${ly}`;
};

// Open chevron at the last point of a path, pointing along the final segment.
export const udArrow = (pts) => {
  const [ax, ay] = pts[pts.length - 2];
  const [bx, by] = pts[pts.length - 1];
  const l = Math.hypot(bx - ax, by - ay);
  const dx = (bx - ax) / l;
  const dy = (by - ay) / l;
  const cx = bx - dx * 6;
  const cy = by - dy * 6;
  return `M ${cx - dy * 4} ${cy + dx * 4} L ${bx} ${by} L ${cx + dy * 4} ${cy - dx * 4}`;
};

// Keeps CLI flags like --final from breaking across lines.
export const udFlags = (text) =>
  text.split(/(--[a-z][a-z-]*)/).map((part, i) =>
    i % 2 ? <code key={i} style={{ whiteSpace: "nowrap" }}>{part}</code> : part
  );

// Shared schematic: tabs pick a route, the route draws itself once, the caption explains it.
// The first mode is always the overview, which shows every edge.
// Called as a plain function: Mintlify cannot resolve one snippet export used as a JSX tag inside another.
export const UdFlow = ({ modes, initialMode, nodes, edges, routes, steps, narrowOverview, viewBox, backdrop, overlay, label }) => {
  const [mode, setMode] = useState(initialMode || modes[0].id);
  const [played, setPlayed] = useState(0);

  const active = modes.find((m) => m.id === mode) || modes[0];
  const isAll = mode === modes[0].id;
  const route = routes[mode] || [];
  const onEdge = (e) => isAll || route.includes(e.id);
  const liveEdges = edges.filter(onEdge);
  const onNode = (id) => isAll || liveEdges.some((e) => e.nodes.includes(id));
  const onSource = (id) => isAll || liveEdges.some((e) => (e.src || []).includes(id));
  const color = (side) => (side === "cloud" ? "var(--ud-cloud)" : "var(--ud-ink)");
  const ctx = { mode, isAll, onNode, onSource, color };

  const pick = (id) => {
    setMode(id);
    setPlayed((n) => n + 1);
  };

  const renderEdge = (e) => {
    const on = onEdge(e);
    const order = route.indexOf(e.id);
    const animate = played > 0 && !isAll && order >= 0;
    const delay = Math.max(order, 0) * 110;
    const stroke = on ? color(e.side) : "var(--ud-line)";
    const width = on && !isAll ? 1.75 : 1.25;
    const lineAnim = animate ? (e.dash ? " ud-fade" : " ud-draw") : "";
    return (
      <g key={`${e.id}-${mode}-${played}`}>
        <path
          className={`ud-edge${lineAnim}`}
          d={udPath(e.pts)}
          pathLength={e.dash ? undefined : 1}
          style={{ stroke, strokeWidth: width, strokeDasharray: e.dash ? "4 4" : undefined, animationDelay: `${delay}ms` }}
        />
        {on && !e.plain && (
          <path
            className={`ud-edge${animate ? " ud-fade" : ""}`}
            d={udArrow(e.pts)}
            style={{ stroke, strokeWidth: width, animationDelay: `${delay + 380}ms` }}
          />
        )}
        {on && e.label && (
          <text
            x={e.label[0]}
            y={e.label[1]}
            textAnchor={e.label[3] || "middle"}
            className={`ud-t-sub${animate ? " ud-fade" : ""}`}
            style={{ fontSize: 11, animationDelay: `${delay + 200}ms`, fill: isAll ? undefined : color(e.side) }}
          >
            {e.label[2]}
          </text>
        )}
      </g>
    );
  };

  const renderNode = (id) => {
    const n = nodes[id];
    const on = onNode(id);
    if (n.kind === "client") {
      return (
        <g key={id}>
          <text x={n.x} y={n.y} textAnchor="middle" className={`ud-t${on ? "" : " is-off"}`}>{n.label}</text>
          <text x={n.x} y={n.y + 15} textAnchor="middle" className="ud-t-sub">{n.sub}</text>
        </g>
      );
    }
    const stroke = on ? color(n.side) : "var(--ud-line)";
    const shape = { fill: "var(--ud-node)", stroke, strokeWidth: on ? 1.25 : 1 };
    const half = n.w / 2;
    const db = n.kind === "db";
    const h = db ? (n.sub ? 52 : 30) : n.sub ? 46 : 30;
    const top = n.y - h / 2;
    const bottom = n.y + h / 2;
    const labelY = n.sub ? (db ? n.y + 2 : n.y - 3) : n.y + (db ? 6.5 : 4.5);
    return (
      <g key={id}>
        {db ? (
          <g className="ud-node" style={shape}>
            <path d={`M ${n.x - half} ${top + 4.5} V ${bottom - 4.5} A ${half} 4.5 0 0 0 ${n.x + half} ${bottom - 4.5} V ${top + 4.5}`} />
            <ellipse cx={n.x} cy={top + 4.5} rx={half} ry={4.5} />
          </g>
        ) : (
          <rect className="ud-node" x={n.x - half} y={top} width={n.w} height={h} rx={8} style={shape} />
        )}
        <text x={n.x} y={labelY} textAnchor="middle" className={`ud-t${n.mono ? " ud-t-mono" : ""}${on ? "" : " is-off"}`}>
          {n.label}
        </text>
        {n.sub && (
          <text x={n.x} y={labelY + 15} textAnchor="middle" className="ud-t-sub">
            {n.sub}
          </text>
        )}
      </g>
    );
  };

  return (
    <figure className="ud not-prose">
      <style>{UD_CSS}</style>
      <div className="ud-tabs" role="group" aria-label="Show a flow">
        {modes.map((m) => (
          <button key={m.id} type="button" className="ud-tab" aria-pressed={m.id === mode} onClick={() => pick(m.id)}>
            {m.label}
          </button>
        ))}
      </div>

      <div className="ud-wide">
        <svg className="ud-svg" viewBox={viewBox} role="img" aria-label={`${label}. ${active.text}`}>
          {backdrop && backdrop(ctx)}
          {edges.filter((e) => !onEdge(e)).map(renderEdge)}
          {edges.filter(onEdge).map(renderEdge)}
          {overlay && overlay(ctx)}
          {Object.keys(nodes).map(renderNode)}
        </svg>
      </div>

      <div className="ud-narrow">
        {isAll ? (
          narrowOverview
        ) : (
          <ol className="ud-strip" key={mode}>
            {steps[mode].map(([text, side, where]) => (
              <li key={text} data-side={side}>
                <strong>{text}</strong>
                <span>{where}</span>
              </li>
            ))}
          </ol>
        )}
      </div>

      <figcaption className="ud-caption">
        {active.trace && <code className="ud-trace">{active.trace}</code>}
        <p>{udFlags(active.text)}</p>
      </figcaption>
    </figure>
  );
};

export const UnicornSystemFlow = ({ initialMode = "overview" }) => {
  const modes = [
    {
      id: "overview",
    label: "Overview",
      text: "Live campus actions run on your computer. Memory runs in your cloud. Both sides run the same Operation catalog, and the reasoning stays in the AI you already use: Unicorn runs no model of its own.",
    },
    {
      id: "local",
    label: "Submit a file",
      trace: '$ unicorn submit "UNIT A2" report.pdf --dry-run',
      text: "The CLI finds the unit from your enrolment, previews upload limits, and waits for --yes or --final. The file goes from your computer straight to Moodle.",
    },
    {
      id: "memory",
    label: "Ask what changed",
      trace: "$ unicorn changes --since Tue",
      text: "Change history lives in your cloud, so the CLI asks /mcp and prints every change in order.",
    },
    {
      id: "widget",
    label: "Use an AI app",
      text: "Every connected app opens with SOUL.md and your memory. Its cards can update your Unicorn plan, but never write to Moodle, Ed Discussion, or OnTrack.",
    },
    {
      id: "sync",
    label: "Hourly sync",
      text: "Every hour Unicorn reads all five sources read-only, records what changed, and prepares the 07:00 digest. No model is called.",
    },
  ];

  const nodes = {
    terminal: { kind: "client", x: 140, y: 40, label: "Terminal agent", sub: "Claude Code, Codex, Cursor" },
    app: { kind: "client", x: 430, y: 40, label: "AI app", sub: "claude.ai, ChatGPT" },
    you: { kind: "client", x: 584, y: 40, label: "You", sub: "in a browser" },
    skill: { x: 80, y: 148, w: 88, label: "SKILL.md", mono: true, side: "local" },
    cli: { x: 200, y: 148, w: 100, label: "Unicorn CLI", side: "local" },
    mcp: { x: 430, y: 148, w: 64, label: "/mcp", mono: true, side: "cloud" },
    panel: { x: 584, y: 148, w: 76, label: "/panel", mono: true, side: "cloud" },
    files: { x: 80, y: 262, w: 80, label: "Your files", side: "local" },
    live: { x: 200, y: 262, w: 112, label: "Source actions", side: "local" },
    kernel: { kind: "db", x: 430, y: 262, w: 112, label: "Memory kernel", side: "cloud" },
    sync: { x: 584, y: 262, w: 96, label: "Hourly sync", side: "cloud" },
  };

  const sources = [
    { id: "ed", label: "Ed Discussion", x: 84 },
    { id: "moodle", label: "Moodle", x: 200 },
    { id: "ontrack", label: "OnTrack", x: 312 },
    { id: "canvas", label: "Canvas", x: 470 },
    { id: "gmail", label: "Gmail", x: 584 },
  ];

  const edges = [
    { id: "tSkill", side: "local", nodes: ["terminal", "skill"], pts: [[140, 66], [140, 102], [80, 102], [80, 133]] },
    { id: "tCli", side: "local", nodes: ["terminal", "cli"], pts: [[140, 66], [140, 102], [200, 102], [200, 133]] },
    { id: "skillCat", side: "local", nodes: ["skill", "catalog"], pts: [[80, 163], [80, 192]], plain: true },
    { id: "cliCat", side: "local", nodes: ["cli", "catalog"], pts: [[200, 163], [200, 192]] },
    { id: "catLive", side: "local", nodes: ["catalog", "live"], pts: [[200, 220], [200, 247]] },
    { id: "filesLive", side: "local", nodes: ["files", "live"], pts: [[120, 262], [144, 262]] },
    { id: "liveBand", side: "local", nodes: ["live"], src: ["moodle"], pts: [[200, 277], [200, 340]] },
    { id: "cliMcp", side: "cloud", nodes: ["cli", "mcp"], pts: [[250, 148], [398, 148]] },
    { id: "appMcp", side: "cloud", nodes: ["app", "mcp"], pts: [[430, 66], [430, 133]] },
    { id: "mcpCat", side: "cloud", nodes: ["mcp", "catalog"], pts: [[430, 163], [430, 192]] },
    { id: "catKernel", side: "cloud", nodes: ["catalog", "kernel"], pts: [[430, 220], [430, 248]] },
    { id: "youPanel", side: "cloud", nodes: ["you", "panel"], pts: [[584, 66], [584, 133]] },
    { id: "panelCat", side: "cloud", nodes: ["panel", "catalog"], pts: [[584, 163], [584, 192]] },
    { id: "bandSync", side: "cloud", nodes: ["sync"], src: ["ed", "moodle", "ontrack", "canvas", "gmail"], pts: [[584, 340], [584, 277]] },
    { id: "syncKernel", side: "cloud", nodes: ["sync", "kernel"], pts: [[536, 262], [486, 262]] },
  ];

  const routes = {
    local: ["tCli", "cliCat", "catLive", "filesLive", "liveBand"],
    memory: ["tCli", "cliMcp", "mcpCat", "catKernel"],
    widget: ["appMcp", "mcpCat", "catKernel"],
    sync: ["bandSync", "syncKernel"],
  };

  const steps = {
    local: [
      ["Terminal agent", "client", "AI agent"],
      ["Unicorn CLI", "local", "Your computer"],
      ["Operation catalog: source actions", "local", "Your computer"],
      ["Reads report.pdf from your files", "local", "Your computer"],
      ["Moodle", "campus", "Campus platform"],
    ],
    memory: [
      ["Terminal agent", "client", "AI agent"],
      ["Unicorn CLI", "local", "Your computer"],
      ["/mcp", "cloud", "Your cloud"],
      ["Operation catalog: memory actions", "cloud", "Your cloud"],
      ["Memory kernel", "cloud", "Your cloud"],
    ],
    widget: [
      ["AI app", "client", "AI agent"],
      ["/mcp", "cloud", "Your cloud"],
      ["Operation catalog: memory actions", "cloud", "Your cloud"],
      ["Memory kernel", "cloud", "Your cloud"],
    ],
    sync: [
      ["Moodle, Ed Discussion, OnTrack, Canvas, Gmail", "campus", "Read-only"],
      ["Hourly sync", "cloud", "Your cloud"],
      ["Memory kernel", "cloud", "Your cloud"],
    ],
  };

  const backdrop = ({ onSource }) => (
    <g>
      <rect x={16} y={88} width={284} height={220} rx={14} style={{ fill: "var(--ud-wash)" }} />
      <rect x={324} y={88} width={340} height={220} rx={14} style={{ fill: "var(--ud-cloud-wash)" }} />
      <text x={32} y={296} className="ud-t" style={{ fontWeight: 600 }}>Your computer</text>
      <text x={340} y={296} className="ud-t" style={{ fontWeight: 600, fill: "var(--ud-cloud)" }}>
        Your cloud
        <tspan className="ud-t-sub" dx={8} style={{ fontWeight: 400 }}>Cloudflare or your own server</tspan>
      </text>
      <rect x={16} y={340} width={648} height={48} rx={12} style={{ fill: "none", stroke: "var(--ud-rule)", strokeWidth: 1 }} />
      <line x1={400} y1={352} x2={400} y2={376} style={{ stroke: "var(--ud-rule)", strokeWidth: 1 }} />
      {sources.map((s) => (
        <text key={s.id} x={s.x} y={364} textAnchor="middle" className={`ud-t${onSource(s.id) ? "" : " is-off"}`}>
          {s.label}
        </text>
      ))}
      <text x={527} y={379} textAnchor="middle" className="ud-t-sub">read by the hourly sync only</text>
    </g>
  );

  // One catalog bar across both localities, drawn over the edges that pass through it.
  const overlay = ({ mode, isAll, color }) => {
    const side = mode === "local" ? "local" : mode === "memory" || mode === "widget" ? "cloud" : null;
    return (
      <g>
        <rect
          className="ud-node"
          x={36}
          y={192}
          width={608}
          height={28}
          rx={8}
          style={{
            fill: "var(--ud-node)",
            stroke: side ? color(side) : isAll ? "var(--ud-ink)" : "var(--ud-line)",
            strokeWidth: side ? 1.25 : 1,
          }}
        />
        <text x={312} y={210.5} textAnchor="middle" className={`ud-t${isAll || side ? "" : " is-off"}`} style={{ fontWeight: 600 }}>
          Operation catalog
        </text>
        <text x={140} y={210} textAnchor="middle" className="ud-t-sub" style={side === "local" ? { fill: "var(--ud-ink)" } : null}>
          source actions
        </text>
        <text x={507} y={210} textAnchor="middle" className="ud-t-sub" style={side === "cloud" ? { fill: "var(--ud-cloud)" } : null}>
          memory actions
        </text>
      </g>
    );
  };

  const narrowOverview = (
    <div className="ud-groups">
      <div className="ud-group" data-side="local">
        <strong>Your computer</strong>
        <span>Unicorn CLI and SKILL.md run live source actions with your files and sign-in.</span>
      </div>
      <div className="ud-group" data-side="cloud">
        <strong>Your cloud</strong>
        <span>/mcp, /panel, the memory kernel, and the hourly sync.</span>
      </div>
      <span className="ud-t-sub" style={{ fontSize: 12.5, color: "var(--ud-muted)" }}>
        Both sides run the same Operation catalog.
      </span>
    </div>
  );

  return UdFlow({
    label: "Unicorn system diagram",
    viewBox: "0 0 680 400",
    initialMode,
    modes,
    nodes,
    edges,
    routes,
    steps,
    backdrop,
    overlay,
    narrowOverview,
  });
};

export const UnicornMemoryLoop = ({ initialMode = "overview" }) => {
  const modes = [
    {
      id: "overview",
      label: "Overview",
      text: "Memory is a list of small facts, each with its own id. A short core is loaded into every session; notes are loaded whole while they fit and searched when they don't. Everything is written through one gate, a note is flagged when the campus data it rests on changes, and you can see and undo every change.",
    },
    {
      id: "learn",
      label: "Learns a fact",
      trace: "You, in ChatGPT: I revise with Sam on Thursday evenings.",
      text: "The agent saves one note with the unit it concerns and an importance from 1 to 5. The gate screens it and lists any similar note already there, so the agent merges instead of saving a duplicate. Tomorrow, Claude opens with it.",
    },
    {
      id: "find",
      label: "Finds it later",
      trace: 'memory_search("和谁一起复习", queries: ["study partner"])',
      text: "Search scores every note: 0.72 relevance + 0.14 recency + 0.14 importance. The agent adds phrasings in other languages, so a Chinese question finds an English note. No model and no embeddings run inside unicorn.",
    },
    {
      id: "stale",
      label: "Notices a change",
      trace: "Moodle moved Assignment 2 from Friday to Monday.",
      text: "A note can point at the synced item it rests on. When that item's deadline, grade, content or status changes, the note is marked MAY BE STALE in every session until the agent checks it, or you press Still true.",
    },
    {
      id: "habit",
      label: "Learns a habit",
      trace: "You hid “Attendance check-in” three weeks running.",
      text: "Counting rules, or your agent, notice a pattern in what you do in the panel and suggest a habit. A suggestion is not memory: it waits in the inbox until you keep it, and a rejected one is never offered again.",
    },
    {
      id: "import",
      label: "Imports from another AI",
      trace: "Paste what ChatGPT already knows about you.",
      text: "On day one, the assistant you already use answers eight questions or exports what it remembers. Unicorn checks every line, holds back secrets and guesses, and you keep only what is true.",
    },
    {
      id: "veto",
      label: "You correct it",
      text: "Every entry has a history. Undo in the panel brings a deleted entry back as itself, or reverts an edit field by field. A line you undo is refused for 30 days in every connected app.",
    },
  ];

  const nodes = {
    tell: { x: 95, y: 90, w: 140, label: "You tell your agent", sub: "memory, remember", side: "local" },
    imp: { x: 95, y: 180, w: 140, label: "Another AI's memory", sub: "one-time import", side: "local" },
    habits: { x: 95, y: 278, w: 140, label: "What you do", sub: "in the panel", side: "local" },
    gate: { x: 262, y: 170, w: 104, label: "Write gate", sub: "screen, dedupe", side: "cloud" },
    inbox: { x: 262, y: 270, w: 104, label: "Suggestions", sub: "need your yes", side: "cloud" },
    core: { x: 415, y: 135, w: 150, label: "Core", sub: "profile, rules, term", side: "cloud" },
    notes: { x: 415, y: 230, w: 150, label: "Notes", sub: "up to 200 entries", side: "cloud" },
    snap: { x: 590, y: 135, w: 120, label: "Session start", sub: "core + notes", side: "cloud" },
    search: { x: 590, y: 230, w: 120, label: "memory_search", sub: "ranked on demand", side: "cloud", mono: true },
    you: { x: 290, y: 370, w: 150, label: "You, in the panel", sub: "review, undo, history", side: "local" },
    sync: { x: 460, y: 370, w: 124, label: "Hourly sync", sub: "a source changed", side: "cloud" },
  };

  const edges = [
    { id: "tellGate", side: "local", nodes: ["tell", "gate"], pts: [[165, 84], [190, 84], [190, 162], [210, 162]] },
    { id: "gateRefuse", side: "cloud", dash: true, nodes: ["gate", "tell"], pts: [[240, 147], [240, 100], [165, 100]], label: [246, 126, "refused, with why", "start"] },
    { id: "impInbox", side: "local", nodes: ["imp", "inbox"], pts: [[165, 180], [180, 180], [180, 262], [210, 262]] },
    { id: "habitsInbox", side: "local", nodes: ["habits", "inbox"], pts: [[165, 278], [210, 278]] },
    { id: "inboxGate", side: "cloud", nodes: ["inbox", "gate"], pts: [[262, 247], [262, 193]], label: [270, 224, "kept", "start"] },
    { id: "gateCore", side: "cloud", nodes: ["gate", "core"], pts: [[314, 162], [326, 162], [326, 135], [340, 135]] },
    { id: "gateNotes", side: "cloud", nodes: ["gate", "notes"], pts: [[314, 178], [326, 178], [326, 230], [340, 230]] },
    { id: "coreSnap", side: "cloud", nodes: ["core", "snap"], pts: [[490, 135], [530, 135]] },
    { id: "notesSnap", side: "cloud", nodes: ["notes", "snap"], pts: [[490, 222], [510, 222], [510, 145], [530, 145]] },
    { id: "notesSearch", side: "cloud", nodes: ["notes", "search"], pts: [[490, 238], [530, 238]] },
    { id: "youInbox", side: "local", nodes: ["you", "inbox"], pts: [[262, 347], [262, 293]], label: [270, 324, "keep or reject", "start"] },
    { id: "youNotes", side: "local", nodes: ["you", "notes"], pts: [[352, 347], [352, 253]], label: [360, 324, "edit, undo", "start"] },
    { id: "syncNotes", side: "cloud", nodes: ["sync", "notes"], pts: [[460, 347], [460, 253]], label: [468, 324, "MAY BE STALE", "start"] },
  ];

  const routes = {
    learn: ["tellGate", "gateNotes", "notesSnap", "coreSnap"],
    find: ["notesSearch"],
    stale: ["syncNotes", "notesSnap"],
    habit: ["habitsInbox", "youInbox", "inboxGate", "gateNotes"],
    import: ["impInbox", "youInbox", "inboxGate", "gateCore", "gateNotes"],
    veto: ["youNotes", "notesSnap"],
  };

  const steps = {
    learn: [
      ["You tell ChatGPT who you revise with", "client", "AI agent"],
      ["The agent saves one note, with unit and importance", "client", "AI agent"],
      ["The write gate screens it and lists look-alikes", "cloud", "Unicorn"],
      ["The next session, in any app, opens with it", "cloud", "Unicorn"],
    ],
    find: [
      ["You ask in Chinese; the note is in English", "client", "AI agent"],
      ["The agent searches with both phrasings", "client", "AI agent"],
      ["Every note is scored: relevance, recency, importance", "cloud", "Unicorn"],
    ],
    stale: [
      ["Moodle moves a deadline", "campus", "Campus platform"],
      ["The hourly sync records the change", "cloud", "Unicorn"],
      ["Notes resting on that item show MAY BE STALE", "cloud", "Unicorn"],
      ["The agent checks it, or you press Still true", "client", "AI agent, or you"],
    ],
    habit: [
      ["You hide the same kind of deadline three times", "local", "You"],
      ["Unicorn suggests a habit", "cloud", "Unicorn"],
      ["You keep it, and it becomes a note", "local", "You"],
    ],
    import: [
      ["Your other AI answers eight questions", "client", "AI agent"],
      ["Unicorn checks every line and holds back secrets", "cloud", "Unicorn"],
      ["You keep what is true", "local", "You"],
    ],
    veto: [
      ["You open an entry's history in the panel", "local", "You"],
      ["Undo restores it as itself, or reverts the edit", "cloud", "Unicorn"],
      ["A line you undid is refused for 30 days", "cloud", "Unicorn"],
    ],
  };

  const backdrop = () => (
    <g>
      <text x={25} y={40} className="ud-t-sub" style={{ fontWeight: 500 }}>Written by</text>
      <text x={340} y={40} className="ud-t-sub" style={{ fontWeight: 500 }}>Kept</text>
      <text x={530} y={40} className="ud-t-sub" style={{ fontWeight: 500 }}>Read by any AI app</text>
      <rect x={330} y={56} width={170} height={232} rx={14} style={{ fill: "var(--ud-cloud-wash)" }} />
      <text x={346} y={80} className="ud-t" style={{ fontWeight: 600, fill: "var(--ud-cloud)" }}>Memory</text>
      <text x={346} y={96} className="ud-t-sub">one fact per entry, with an id</text>
      <line x1={548} y1={366} x2={564} y2={366} style={{ stroke: "var(--ud-cloud)", strokeWidth: 1.5 }} />
      <text x={570} y={370} className="ud-t-sub">Unicorn</text>
      <line x1={548} y1={386} x2={564} y2={386} style={{ stroke: "var(--ud-ink)", strokeWidth: 1.5 }} />
      <text x={570} y={390} className="ud-t-sub">AI agent, or you</text>
    </g>
  );

  const narrowOverview = (
    <div className="ud-groups">
      <div className="ud-group" data-side="local">
        <strong>Written by your agent, your other AI, or what you do</strong>
        <span>Everything passes one write gate. Guesses wait for your yes.</span>
      </div>
      <div className="ud-group" data-side="cloud">
        <strong>Kept as entries with ids</strong>
        <span>A small core is always loaded. Notes, up to 200, are loaded while they fit and searched when they don't.</span>
      </div>
      <div className="ud-group" data-side="local">
        <strong>Checked by you</strong>
        <span>Every change has a history and an undo. Notes are flagged when their source changes.</span>
      </div>
    </div>
  );

  return UdFlow({
    label: "Unicorn memory",
    viewBox: "0 0 680 410",
    initialMode,
    modes,
    nodes,
    edges,
    routes,
    steps,
    backdrop,
    narrowOverview,
  });
};


export const UnicornBigPicture = ({ initialMode = "overview" }) => {
  const modes = [
    {
      id: "overview",
      label: "Overview",
      text: "Five campus sources come in through one hourly sync that runs no AI model. Unicorn keeps every item and every change, groups them into Units, and holds your memory. Your AI agent reads all of it through one door and does the thinking. You see and correct the same data in the panel.",
    },
    {
      id: "sync",
      label: "Every hour",
      text: "The sync reads each source read-only, stores new items, records what changed (a moved deadline, a new grade), files each item under its Unit, and refreshes the term in memory. Plain code, no model, no bill.",
    },
    {
      id: "ask",
      label: "You ask your agent",
      trace: "You, in Claude: what changed in my units this week?",
      text: "Claude opens already briefed with your memory, calls one tool, and gets every change in order from the kernel. The answer is Claude's; the facts are Unicorn's.",
    },
    {
      id: "write",
      label: "Your agent writes back",
      trace: "Claude saves a plan and a note.",
      text: "An agent can write only to Unicorn's own state: memory, plans, notes, briefs, and, after you agree to its plan, Unicorn's settings. Nothing an agent does writes to Moodle, Ed Discussion or OnTrack.",
    },
    {
      id: "correct",
      label: "You correct it",
      text: "In the panel you hide a deadline, undo a memory edit, or move an item to another assignment. Your word holds for every reader: the panel, your AI and the reminders all see the same thing.",
    },
  ];

  const srcY = { moodle: 84, ed: 134, ontrack: 184, more: 234 };
  const nodes = {
    moodle: { x: 66, y: srcY.moodle, w: 100, label: "Moodle", side: "local" },
    ed: { x: 66, y: srcY.ed, w: 100, label: "Ed Discussion", side: "local" },
    ontrack: { x: 66, y: srcY.ontrack, w: 100, label: "OnTrack", side: "local" },
    more: { x: 66, y: srcY.more, w: 100, label: "Canvas, Gmail", side: "local" },
    sync: { x: 214, y: 159, w: 104, label: "Hourly sync", sub: "no AI model", side: "cloud" },
    items: { x: 374, y: 104, w: 132, label: "Items, changes", sub: "every change kept", side: "cloud" },
    units: { x: 374, y: 170, w: 132, label: "Units", sub: "one per subject", side: "cloud" },
    memory: { kind: "db", x: 374, y: 240, w: 132, label: "Memory", sub: "core + notes", side: "cloud" },
    mcp: { x: 520, y: 110, w: 84, label: "/mcp door", sub: "tools, memory", side: "cloud" },
    panel: { x: 520, y: 226, w: 84, label: "Panel", sub: "see, correct", side: "cloud" },
    ai: { x: 642, y: 110, w: 104, label: "AI Agent", sub: "Claude, ChatGPT", side: "local" },
    you: { x: 642, y: 226, w: 104, label: "You", sub: "in a browser", side: "local" },
  };

  const srcEdge = (id) => ({ id: `src_${id}`, side: "local", nodes: [id], plain: true, pts: [[116, srcY[id]], [140, srcY[id]], [140, 159]] });
  const edges = [
    srcEdge("moodle"),
    srcEdge("ed"),
    srcEdge("ontrack"),
    srcEdge("more"),
    { id: "bus", side: "cloud", nodes: ["sync"], pts: [[140, 159], [162, 159]], label: [66, 272, "read-only, hourly", "middle"] },
    { id: "syncItems", side: "cloud", nodes: ["sync", "items"], pts: [[266, 152], [284, 152], [284, 104], [308, 104]] },
    { id: "syncUnits", side: "cloud", nodes: ["sync", "units"], pts: [[266, 166], [284, 166], [284, 170], [308, 170]] },
    { id: "syncMemory", side: "cloud", nodes: ["sync", "memory"], pts: [[266, 180], [284, 180], [284, 240], [308, 240]] },
    { id: "kernelMcp", side: "cloud", nodes: ["items", "units", "mcp"], plain: true, pts: [[440, 110], [478, 110]] },
    { id: "kernelPanel", side: "cloud", nodes: ["memory", "units", "panel"], plain: true, pts: [[440, 226], [478, 226]] },
    { id: "aiMcp", side: "local", nodes: ["ai", "mcp"], pts: [[590, 110], [562, 110]] },
    { id: "youPanel", side: "local", nodes: ["you", "panel"], pts: [[590, 226], [562, 226]] },
    { id: "mcpMemory", side: "local", dash: true, nodes: ["mcp", "memory"], pts: [[520, 133], [520, 160], [460, 160], [460, 240], [440, 240]], label: [468, 196, "writes", "start"] },
    { id: "panelMemory", side: "local", nodes: ["panel", "memory"], pts: [[500, 249], [500, 274], [420, 274], [420, 259]], label: [460, 288, "undo, hide", "middle"] },
  ];

  const routes = {
    sync: ["src_moodle", "src_ed", "src_ontrack", "src_more", "bus", "syncItems", "syncUnits", "syncMemory"],
    ask: ["aiMcp", "kernelMcp"],
    write: ["aiMcp", "mcpMemory"],
    correct: ["youPanel", "kernelPanel", "panelMemory"],
  };

  const steps = {
    sync: [
      ["Moodle, Ed Discussion, OnTrack, Canvas, Gmail", "campus", "Read-only"],
      ["Hourly sync, no model", "cloud", "Unicorn"],
      ["Items and every change, filed under Units", "cloud", "Unicorn"],
      ["The term in memory is refreshed", "cloud", "Unicorn"],
    ],
    ask: [
      ["You ask Claude what changed", "client", "AI agent"],
      ["Claude calls the /mcp door", "cloud", "Unicorn"],
      ["The kernel returns every change in order", "cloud", "Unicorn"],
      ["Claude writes the answer", "client", "AI agent"],
    ],
    write: [
      ["Claude saves a plan and a note", "client", "AI agent"],
      ["The door writes to Unicorn's own state only", "cloud", "Unicorn"],
    ],
    correct: [
      ["You hide a deadline or undo an edit", "local", "You"],
      ["The panel, your AI and reminders all follow it", "cloud", "Unicorn"],
    ],
  };

  const backdrop = ({ onSource }) => (
    <g>
      <text x={16} y={40} className="ud-t-sub" style={{ fontWeight: 500 }}>Campus</text>
      <rect x={168} y={52} width={406} height={244} rx={14} style={{ fill: "var(--ud-cloud-wash)" }} />
      <text x={184} y={74} className="ud-t" style={{ fontWeight: 600, fill: "var(--ud-cloud)" }}>
        Unicorn
        <tspan className="ud-t-sub" dx={8} style={{ fontWeight: 400 }}>your Cloudflare, or a hosted server</tspan>
      </text>
      <text x={642} y={40} textAnchor="middle" className="ud-t-sub" style={{ fontWeight: 500 }}>Thinking</text>
      <line x1={420} y1={330} x2={436} y2={330} style={{ stroke: "var(--ud-cloud)", strokeWidth: 1.5 }} />
      <text x={442} y={334} className="ud-t-sub">Unicorn</text>
      <line x1={500} y1={330} x2={516} y2={330} style={{ stroke: "var(--ud-ink)", strokeWidth: 1.5 }} />
      <text x={522} y={334} className="ud-t-sub">campus, AI agents, you</text>
    </g>
  );

  const narrowOverview = (
    <div className="ud-groups">
      <div className="ud-group" data-side="local">
        <strong>Campus</strong>
        <span>Moodle, Ed Discussion, OnTrack, Canvas and Gmail, read once an hour.</span>
      </div>
      <div className="ud-group" data-side="cloud">
        <strong>Unicorn</strong>
        <span>Items and every change, Units, and memory. No AI model inside.</span>
      </div>
      <div className="ud-group" data-side="local">
        <strong>Your AI agent and you</strong>
        <span>Your agent uses the /mcp door and does the thinking. You use the panel.</span>
      </div>
    </div>
  );

  return UdFlow({
    label: "Unicorn in one picture",
    viewBox: "0 0 700 350",
    initialMode,
    modes,
    nodes,
    edges,
    routes,
    steps,
    backdrop,
    narrowOverview,
  });
};


export const UnicornDataComposer = () => {
  const [focus, setFocus] = useState(null);

  const primitives = [
    { id: "temporal", gloss: "dates" },
    { id: "state", gloss: "status" },
    { id: "relation", gloss: "links" },
    { id: "actor", gloss: "who" },
    { id: "scalar", gloss: "marks" },
  ];

  const sources = [
    {
      id: "moodle",
      name: "Moodle",
      raw: "Assignment 2, due Fri 23:55, draft, 17.5/20",
      uses: ["temporal", "state", "scalar"],
      bucket: "UNIT/assignment-2",
      event: "deadline.changed",
      n: 419,
    },
    {
      id: "ed",
      name: "Ed Discussion",
      raw: "Staff notice #42: Assignment 2 rubric clarified",
      uses: ["relation", "actor"],
      bucket: "UNIT/assignment-2",
      event: "notice.posted",
      n: 420,
    },
    {
      id: "ontrack",
      name: "OnTrack",
      raw: "Task 3.2, Ready for Feedback",
      uses: ["temporal", "state"],
      bucket: "UNIT/task-3-2",
      event: "state.changed",
      n: 421,
    },
    {
      id: "gmail",
      name: "Gmail",
      raw: "Re: UNIT Assignment 2 extension granted until Monday 17:00",
      uses: ["relation", "actor"],
      bucket: null,
      event: "item.added",
      n: 422,
    },
  ];

  const cur = sources.find((s) => s.id === focus);
  const summary = cur
    ? cur.bucket
      ? `${cur.name} adds event #${cur.n} ${cur.event}. Its structure names the unit, so it files itself under ${cur.bucket}.`
      : `${cur.name} adds event #${cur.n} ${cur.event}. Free text names no unit, so it waits until the triage playbook or you file it.`
    : "Three records file themselves under UNIT; the Gmail thread waits for triage. The event log moves from 418 to 422, and events are never pruned.";

  return (
    <figure className="ud not-prose">
      <style>{UD_CSS}</style>
      <div className={`ud-mx${cur ? " is-focused" : ""}`} role="group" aria-label="How four source records map onto five primitives">
        <div className="ud-mx-row ud-mx-head" aria-hidden="true">
          <span className="ud-t-sub" style={{ fontSize: 12, color: "var(--ud-muted)" }}>Source record</span>
          {primitives.map((p) => (
            <span key={p.id} className="ud-mx-col ud-mx-cell">
              <b>{p.id}</b>
              <span>{p.gloss}</span>
            </span>
          ))}
          <span className="ud-mx-out" style={{ color: "var(--ud-muted)", fontSize: 12 }}>Filed under, event</span>
        </div>
        {sources.map((s) => (
          <button
            key={s.id}
            type="button"
            className="ud-mx-row"
            aria-pressed={focus === s.id}
            onClick={() => setFocus(focus === s.id ? null : s.id)}
          >
            <span className="ud-mx-src">
              <b>{s.name}</b>
              <span>{s.raw}</span>
            </span>
            {primitives.map((p) => (
              <span key={p.id} className="ud-mx-cell" aria-label={s.uses.includes(p.id) ? p.id : undefined}>
                <span className={`ud-dot${s.uses.includes(p.id) ? " is-on" : ""}`} />
              </span>
            ))}
            <span className="ud-mx-tags">{s.uses.join(", ")}</span>
            <span className="ud-mx-out">
              {s.bucket ? <code>{s.bucket}</code> : <span style={{ color: "var(--ud-ink)" }}>Waits for triage</span>}
              <span>
                #{s.n} <code>{s.event}</code>
              </span>
            </span>
          </button>
        ))}
      </div>
      <div className="ud-foot">
        <p>{summary}</p>
        {cur && (
          <button type="button" className="ud-link" onClick={() => setFocus(null)}>
            Show all sources
          </button>
        )}
      </div>
    </figure>
  );
};

export const UnicornCollaborationLoop = () => {
  const [tab, setTab] = useState("sticky");
  const [stage, setStage] = useState(0); // 0 written, 1 undone, 2 next session refused
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (stage !== 1) return;
    const t = setTimeout(() => setStage(2), 900);
    return () => clearTimeout(t);
  }, [stage]);

  const wrong = "UNIT weekly quizzes are worth 20%.";

  const sessionSteps = [
    {
      title: "App connects",
      who: "any MCP client",
      wire: "instructions: SOUL.md\nmemory: core in full, notes while they fit, lines you undid",
      note: "Claude, ChatGPT, and Cursor start with the same rules and preferences before your first message.",
    },
    {
      title: "Tool call",
      who: "upcoming({ days: 7 })",
      wire: '3 due in 7 days\nMemory: 1 entry is MAY BE STALE (source changed).\nNext: course({ code: "UNIT" })',
      note: "Every reply ends with Memory: and Next: lines that suggest the follow-up.",
    },
    {
      title: "Interactive card",
      who: "ui://unicorn/plan-checklist",
      wire: "You tick a task\nsave_plan() checks for stale lines, then saves",
      note: "Cards write only to Unicorn, never to Moodle, Ed Discussion, OnTrack, Canvas, or Gmail.",
    },
    {
      title: "You review",
      who: "/panel/activity",
      wire: "Claude  save_plan  61 ms",
      note: "Every call stays visible for 30 days. Your edits and undos override every future session.",
    },
  ];

  return (
    <figure className="ud not-prose">
      <style>{UD_CSS}</style>
      <div className="ud-tabs" role="group" aria-label="Choose a view">
        <button type="button" className="ud-tab" aria-pressed={tab === "sticky"} onClick={() => setTab("sticky")}>
          Sticky Undo
        </button>
        <button type="button" className="ud-tab" aria-pressed={tab === "session"} onClick={() => setTab("session")}>
          Session loop
        </button>
      </div>

      {tab === "sticky" ? (
        <div className="ud-two">
          <div className="ud-sheet">
            <h4>
              Memory <span>core in every session, notes as entries</span>
            </h4>
            <div className="ud-store">
              <div className="ud-store-head"><code>Core · You</code><span>always loaded</span></div>
              <p>Works Tue and Thu evenings. Prefers short checklists.</p>
            </div>
            <div className="ud-store">
              <div className="ud-store-head"><code>Notes · m_3f2a91c0</code><span>Unit A · importance 4</span></div>
              <p>Revises with Sam on Thursday evenings.</p>
            </div>
            <div className="ud-store">
              <div className="ud-store-head"><code>Notes · m_8c01d7e4</code><span>Unit B · MAY BE STALE</span></div>
              <p>
                Assignment 2 is due Friday. <span className="ud-age">Moodle moved the deadline</span>
              </p>
            </div>
            <div className="ud-store">
              <div className="ud-store-head"><code>Core · Rules</code><span>kept word for word</span></div>
              <p>Attendance is a hurdle with no grade weight.</p>
              <p className={`ud-wrong${stage > 0 ? " is-gone" : ""}`}>{wrong}</p>
            </div>
          </div>

          <ol className="ud-time">
            <li className="is-done">
              <span className="ud-time-when">Yesterday</span>
              <p>ChatGPT added a correction:</p>
              <span className="ud-quote">{wrong}</span>
              <p style={{ color: "var(--ud-muted)", fontSize: 12.5 }}>It read an archived thread from last year.</p>
            </li>
            <li className={stage > 0 ? "is-done" : "is-now"}>
              <span className="ud-time-when">Today, on the Memory page</span>
              {stage === 0 ? (
                <>
                  <p>You spot the wrong line.</p>
                  <button type="button" className="ud-btn" onClick={() => setStage(1)}>
                    Undo
                  </button>
                </>
              ) : (
                <p className="ud-enter">You undid it. The history keeps the edit, and the line is marked rejected.</p>
              )}
            </li>
            <li className={stage === 2 ? "is-done" : "is-pending"}>
              <span className="ud-time-when">Next session</span>
              {stage === 2 ? (
                <div className="ud-enter">
                  <p>Claude tried to add the line again and was refused.</p>
                  <p style={{ color: "var(--ud-muted)" }}>The rejection holds for 30 days in every connected app.</p>
                  <button type="button" className="ud-link" style={{ marginTop: 6 }} onClick={() => setStage(0)}>
                    Replay
                  </button>
                </div>
              ) : (
                <p>{stage === 1 ? "Claude reconnects…" : "Waiting on you."}</p>
              )}
            </li>
          </ol>
        </div>
      ) : (
        <ol className="ud-steps">
          {sessionSteps.map((s, i) => (
            <li key={s.title} className="ud-step" data-open={step === i}>
              <button type="button" className="ud-step-btn" aria-expanded={step === i} onClick={() => setStep(i)}>
                <span className="ud-step-n">{i + 1}</span>
                <span className="ud-step-title">
                  {s.title}
                  <span className="ud-mono">{s.who}</span>
                </span>
              </button>
              {step === i && (
                <div className="ud-step-body">
                  <pre className="ud-wire">{s.wire}</pre>
                  <p>{s.note}</p>
                </div>
              )}
            </li>
          ))}
        </ol>
      )}
    </figure>
  );
};

export const UnicornTrustStages = () => {
  // Only the phone layout needs a choice: three columns don't fit, so tabs pick one.
  const [stage, setStage] = useState("local");

  const stages = [
    {
      id: "local",
      title: "Local CLI",
      sub: "Stage 1",
      side: "local",
      cmd: "npm install -g @tuuhub/unicorn && unicorn auth",
      custody: "Your computer",
      storage: "Local sign-in store and your files",
      guards: [
        ["No cloud hop", "Reads, uploads, and downloads go straight to Moodle, Ed Discussion, and OnTrack."],
        ["Staged writes", "--dry-run previews upload limits before --yes or --final runs."],
        ["No account needed", "Works without a Cloudflare account or a hosted server."],
      ],
    },
    {
      id: "worker",
      title: "Your Cloudflare",
      sub: "Stage 2A",
      side: "cloud",
      cmd: "unicorn setup",
      custody: "Your free Cloudflare account",
      storage: "A single-user database in that account",
      guards: [
        ["Private addresses blocked", "Outbound requests to private and loopback addresses are refused."],
        ["Secrets stay scoped", "Worker secrets win over stored ones; plugins see only PLUGIN_SECRET_* values."],
        ["Read-only custom tools", "One SELECT over five views, capped at 200 rows."],
        ["Sign-in guards", "A rejected Okta credential stops retries so your university account avoids lockouts."],
      ],
    },
    {
      id: "hosted",
      title: "Hosted server",
      sub: "Stage 2B",
      side: "cloud",
      cmd: "docker compose up -d",
      custody: "The operator's server",
      storage: "One SQLite file per student",
      guards: [
        ["Separate files", "Custom queries can't cross into another student's data."],
        ["Per-student keys", "Credentials are encrypted with a key derived for each student."],
        ["Revocable access", "OAuth or personal access tokens you can rotate. Admin endpoints stay off."],
      ],
    },
  ];

  const rows = [
    ["Start with", (s) => <code>{s.cmd}</code>],
    ["Credentials held by", (s) => s.custody],
    ["Data stored in", (s) => s.storage],
    [
      "Protections",
      (s) => (
        <ul className="ud-guards">
          {s.guards.map(([k, v]) => (
            <li key={k}>
              <b>{k}</b>
              <span>{udFlags(v)}</span>
            </li>
          ))}
        </ul>
      ),
    ],
  ];

  const cur = stages.find((s) => s.id === stage) || stages[0];

  return (
    <figure className="ud not-prose">
      <style>{UD_CSS}</style>

      <div className="ud-wide">
        <div className="ud-table">
          <span />
          <span className="ud-fork-start">Start here</span>
          <span className="ud-fork">
            <span className="ud-fork-line" />
            <span>Then add memory, either way</span>
          </span>

          <span />
          {stages.map((s) => (
            <div key={s.id} className={`ud-colhead${s.side === "cloud" ? " is-cloud" : ""}`}>
              <b>{s.title}</b>
              <span>{s.sub}</span>
            </div>
          ))}

          {rows.flatMap(([label, render]) => [
            <span key={label} className="ud-rowhead">{label}</span>,
            ...stages.map((s) => (
              <div key={`${label}-${s.id}`} className="ud-cell">
                {render(s)}
              </div>
            )),
          ])}
        </div>
      </div>

      <div className="ud-narrow">
        <div className="ud-tabs" role="group" aria-label="Choose a stage">
          {stages.map((s) => (
            <button key={s.id} type="button" className="ud-tab" aria-pressed={stage === s.id} onClick={() => setStage(s.id)}>
              {s.title}
            </button>
          ))}
        </div>
        <dl className="ud-dl">
          {rows.map(([label, render]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{render(cur)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </figure>
  );
};
