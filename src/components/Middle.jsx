const APPS = [
  ["SL", "slack"],
  ["ST", "stripe"],
  ["PG", "postgres"],
  ["HS", "hubspot"],
  ["NO", "notion"],
  ["GM", "gmail"],
  ["LN", "linear"],
  ["ZD", "zendesk"],
  ["SF", "salesforce"],
  ["JI", "jira"],
  ["GH", "github"],
  ["IN", "intercom"],
];

function AppRow({ hidden }) {
  return (
    <div className="app-row" aria-hidden={hidden || undefined}>
      {APPS.map(([code, name]) => (
        <div className="app-tile" key={code}>
          <span>{code}</span>
          <small>{name}</small>
        </div>
      ))}
      <div className="app-tile more">
        <span>+</span>
        <small>233 more</small>
      </div>
    </div>
  );
}

export function Integrations() {
  return (
    <section className="band band-apps" id="product">
      <p className="marquee-label reveal">connects to 240 apps, and to whatever you build yourself.</p>
      <div className="marquee" aria-label="Connected apps">
        <div className="marquee-track">
          <AppRow />
          <AppRow hidden />
        </div>
      </div>
    </section>
  );
}

export function Glue() {
  return (
    <section className="band">
      <div className="split head-split reveal">
        <div>
          <p className="badge">
            <i />
            content service
          </p>
          <h2>
            Most of a process is <em>glue.</em>
          </h2>
        </div>
        <p className="aside">
          Copy this into that. Check it went through. Ask Dana if it is fine. Flowline takes the
          glue and leaves you the decisions.
        </p>
      </div>
    </section>
  );
}

const GANTT = [
  { name: "read refund", ms: "120 ms", start: 0, width: 58, kind: "bar" },
  { name: "check amount", ms: "8 ms", start: 62, width: 7, kind: "tick" },
  { name: "branch, over 5000", ms: "1 ms", start: 70, width: 4, kind: "tick" },
  { name: "ask finance", ms: "on Dana", start: 76, width: 18, kind: "wait" },
];

export function CanvasSection() {
  return (
    <section className="band" id="how">
      <div className="split canvas-split">
        <div className="reveal">
          <p className="idx">01</p>
          <h2>One canvas, every branch</h2>
          <p className="body">
            Drop a trigger, add a condition, split the path. A step that fails at 3am is retried
            four times.
          </p>
        </div>
        <article className="glass run-card reveal" aria-label="Run 41902">
          <header>
            <span>run 41902</span>
            <span>finished in 129 ms</span>
          </header>
          <ul className="gantt">
            {GANTT.map((row) => (
              <li key={row.name}>
                <span className="g-name">
                  {row.kind === "wait" ? <Clock /> : <Check />}
                  {row.name}
                </span>
                <span className="g-track">
                  <i
                    className={`g-bar ${row.kind}`}
                    style={{ left: `${row.start}%`, width: `${row.width}%` }}
                  />
                </span>
                <span className="g-ms">{row.ms}</span>
              </li>
            ))}
          </ul>
          <div className="axis" aria-hidden="true">
            <span>0</span>
            <span>50</span>
            <span>100</span>
            <span>150</span>
            <span>200 ms</span>
          </div>
        </article>
      </div>
    </section>
  );
}

export function Approvals() {
  return (
    <section className="band">
      <div className="split approval-split">
        <article className="glass slack-card reveal">
          <header>
            <strong>#finance</strong>
            <span>
              today
              <br />
              9:41
            </span>
          </header>
          <div className="slack-msg">
            <span className="mini-mark" aria-hidden="true">
              »
            </span>
            <div>
              <b>Flowline</b>
              <p>Refund of 6,400 for Northwind is over your limit. Send it?</p>
            </div>
          </div>
          <dl>
            <div>
              <dt>amount</dt>
              <dd>6,400 USD</dd>
            </div>
            <div>
              <dt>customer</dt>
              <dd>Northwind</dd>
            </div>
            <div>
              <dt>rule</dt>
              <dd>over 5,000 needs a human</dd>
            </div>
          </dl>
          <footer>
            <button className="btn btn-lime btn-sm" type="button">
              ✓ Approve
            </button>
            <button className="btn btn-ghost btn-sm" type="button">
              Hold
            </button>
            <span className="wait">waiting 27 min</span>
          </footer>
        </article>
        <div className="reveal">
          <p className="idx">02</p>
          <h2>Approvals where people already are</h2>
          <p className="body">
            Send a step to Slack, get a yes or a no, keep moving. Nobody learns another dashboard.
          </p>
        </div>
      </div>
    </section>
  );
}

const BARS = [
  { day: "mon", h: 72 },
  { day: "tue", h: 96 },
  { day: "wed", h: 118 },
  { day: "thu", h: 142 },
  { day: "fri", h: 168 },
  { day: "sat", h: 206, hot: true },
];

export function Record() {
  return (
    <section className="band" id="record">
      <div className="split record-split">
        <div className="reveal">
          <p className="idx">03</p>
          <h2>Every run is on the record</h2>
          <p className="body">
            Inputs, outputs and timings for 90 days. Replay any run before you trust it with money.
          </p>
        </div>
        <article className="glass chart-card reveal" aria-label="Runs per weekday">
          <header>
            <span>runs per weekday</span>
            <span>62,000 average</span>
          </header>
          <div className="iso-row">
            {BARS.map((bar, index) => (
              <div className="iso-col" key={bar.day} style={{ animationDelay: `${index * 0.06}s` }}>
                <IsoColumn h={bar.h} hot={bar.hot} />
                <small>{bar.day}</small>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

function IsoColumn({ h, hot }) {
  const y = 6;
  const d = 14;
  const foot = y + h;
  const left = hot ? "#b6e22e" : "#2b2b2b";
  const right = hot ? "#e7ff73" : "#555555";
  const cap = hot ? "#f6ffd2" : "#8d8d8d";
  const height = foot + d * 2 + 6;
  return (
    <svg className={`iso-svg ${hot ? "hot" : ""}`} width="70" height={height} viewBox={`0 0 70 ${height}`} aria-hidden="true">
      <polygon points={`12,${y + d} 34,${y + d * 2} 34,${foot + d * 2} 12,${foot + d}`} fill={left} />
      <polygon points={`34,${y + d * 2} 56,${y + d} 56,${foot + d} 34,${foot + d * 2}`} fill={right} />
      <polygon points={`12,${y + d} 34,${y} 56,${y + d} 34,${y + d * 2}`} fill={cap} />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
      <path d="M3 8.2 6.2 11.4 13 4.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
function Clock() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
      <circle cx="8" cy="8" r="5.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 5.2V8.2l2 1.4" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
