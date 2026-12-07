const HOURS = ["09", "11", "13", "15"];
const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

const FACES = [
  ["#d7b49e", "#3a2a24", "A"],
  ["#c68642", "#1c1c1c", "B"],
  ["#f1c27d", "#6b4423", "C"],
  ["#8d5524", "#111", "D"],
  ["#e0ac69", "#4a3728", "E"],
];

export default function Tuesday() {
  return (
    <section className="band" id="tuesday">
      <div className="split head-split reveal">
        <div>
          <p className="badge">
            <i />
            daily view
          </p>
          <h2>
            A <em>Tuesday</em>, seen from Flowline.
          </h2>
        </div>
        <p className="aside">
          The screen people actually keep open: what ran, what is queued, and who still owes an
          answer.
        </p>
      </div>

      <div className="tue-grid">
        <article className="glass tue-week reveal">
          <header>
            <span>this week, run by run</span>
            <em>
              <Clock /> next run in 12 min
            </em>
          </header>
          <div className="heat">
            <div className="heat-hours">
              {HOURS.map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>
            <div className="heat-cols">
              {DAYS.map((day) => (
                <div key={day} className={`heat-col ${day === "tue" ? "today" : ""}`}>
                  {HOURS.map((h) => (
                    <i key={h} className={day === "tue" && h === "13" ? "on" : ""} />
                  ))}
                  <small>{day}</small>
                </div>
              ))}
            </div>
          </div>
        </article>

        <article className="glass tue-ring reveal">
          <header>hands off</header>
          <Ring value={82} />
          <p>of steps finish without a person in the loop</p>
        </article>

        <article className="glass tue-wait reveal">
          <header>waiting on people</header>
          <div className="faces" aria-hidden="true">
            {FACES.map(([skin, hair, letter]) => (
              <Face key={letter} skin={skin} hair={hair} />
            ))}
          </div>
          <strong>3</strong>
          <p>Longest wait, 28 minutes, in #finance</p>
        </article>

        <article className="glass tue-fail reveal">
          <header>failures and recoveries</header>
          <svg viewBox="0 0 280 110" className="waves" aria-hidden="true">
            <path
              d="M4 62 C 40 62, 48 28, 86 28 S 130 78, 168 70 230 30, 276 46"
              fill="none"
              stroke="#6d6d6d"
              strokeWidth="2"
            />
            <path
              d="M4 78 C 36 78, 50 48, 90 52 S 140 92, 180 64 236 40, 276 58"
              fill="none"
              stroke="#d5ff3c"
              strokeWidth="2.2"
            />
          </svg>
          <p className="legend">
            <i /> failures <b /> recoveries
          </p>
        </article>

        <article className="glass tue-map reveal">
          <header>where it ran</header>
          <DotMap />
          <p className="legend map-legend">
            <span>eur 46%</span>
            <span>usa 38%</span>
            <span>aus 16%</span>
          </p>
        </article>
      </div>
    </section>
  );
}

function Ring({ value }) {
  const r = 54;
  const c = 2 * Math.PI * r;
  const dash = (value / 100) * c;
  return (
    <svg viewBox="0 0 140 140" className="ring" aria-label={`${value} percent`}>
      <circle cx="70" cy="70" r={r} />
      <circle
        cx="70"
        cy="70"
        r={r}
        className="ring-val"
        style={{ strokeDasharray: `${dash} ${c}`, strokeDashoffset: 0 }}
      />
      <text x="70" y="76">
        {value}%
      </text>
    </svg>
  );
}

function Face({ skin, hair }) {
  return (
    <svg viewBox="0 0 48 48" className="face">
      <circle cx="24" cy="24" r="24" fill="#1a1a1a" />
      <path d="M8 40c2-8 8-12 16-12s14 4 16 12" fill={skin} />
      <circle cx="24" cy="22" r="8" fill={skin} />
      <path d="M12 22c1-10 6-16 12-16s11 6 12 16c-3-3-7-4-12-4s-9 1-12 4Z" fill={hair} />
    </svg>
  );
}

function DotMap() {
  const clusters = [
    { x: 78, y: 42, n: 18, hot: false },
    { x: 168, y: 48, n: 26, hot: true },
    { x: 236, y: 78, n: 8, hot: false },
  ];
  const dots = [];
  clusters.forEach((cluster, ci) => {
    for (let i = 0; i < cluster.n; i++) {
      const ang = i * 2.4;
      const rad = 4 + (i % 5) * 3.2;
      dots.push({
        cx: cluster.x + Math.cos(ang) * rad,
        cy: cluster.y + Math.sin(ang) * rad * 0.62,
        hot: cluster.hot && i % 4 === 0,
        key: `${ci}-${i}`,
      });
    }
  });
  return (
    <svg viewBox="0 0 280 120" className="dotmap" aria-hidden="true">
      {dots.map((d) => (
        <circle key={d.key} cx={d.cx} cy={d.cy} r={d.hot ? 2.1 : 1.5} className={d.hot ? "hot" : ""} />
      ))}
    </svg>
  );
}

function Clock() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
      <circle cx="8" cy="8" r="5.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 4.8V8.3l2.1 1.3" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
