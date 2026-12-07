const LOG = [
  ["09:41:02", "refunds over 5000", "129 ms"],
  ["09:38:57", "weekly export", "2.1 s"],
  ["09:31:14", "invoice reminder", "410 ms"],
];

export default function Hero({ onStart, onWatch }) {
  return (
    <section className="hero" id="top">
      <div className="hero-copy reveal">
        <p className="badge">
          <b />
          open beta / 240 apps connected
        </p>
        <h1>
          The handoffs run
          <br />
          <em>themselves.</em>
        </h1>
        <p className="lede">
          Flowline runs the steps between your apps and only pings a person when it matters.
        </p>
        <div className="hero-actions">
          <button className="btn btn-lime btn-lg" type="button" onClick={onStart}>
            Start free
          </button>
          <button className="btn btn-ghost btn-lg" type="button" onClick={onWatch}>
            <Play />
            Watch a build, 2 minutes
          </button>
        </div>
        <p className="fine">free for 14 days / no card / no call with sales</p>
      </div>

      <article className="flow-card reveal" aria-label="Refund workflow">
        <header className="flow-head">
          <div>
            <strong>Refunds over 5000</strong>
            <span>3 steps / 1 branch</span>
          </div>
          <em className="running">running</em>
        </header>

        <div className="flow-stage">
          <div className="flow-tools" aria-hidden="true">
            <span><CursorIcon /></span>
            <span><PlusIcon /></span>
            <span><ReturnIcon /></span>
          </div>
          <span className="pct">100%</span>
          <svg className="flow-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M32 52 C 40 46, 46 28, 54 24" />
            <path d="M66 22 C 74 20, 80 24, 86 30" />
            <path d="M34 58 C 44 70, 50 72, 58 66" />
            <circle className="junction" cx="34" cy="55" r="1.1" />
          </svg>
          <span className="branch true">true</span>
          <span className="branch else">else</span>

          <div className="node n-refund">
            <strong>Refund created</strong>
            <small>stripe</small>
          </div>
          <div className="node n-amount">
            <strong>Amount over 5000</strong>
            <small>condition</small>
          </div>
          <div className="node n-ask">
            <strong>Ask finance</strong>
            <small>waiting on a yes</small>
            <em>+ 26 min</em>
          </div>
          <div className="node n-log">
            <strong>Log to warehouse</strong>
            <small>postgres</small>
          </div>
        </div>

        <div className="log">
          <p>last runs</p>
          <ul>
            {LOG.map(([time, name, dur]) => (
              <li key={time}>
                <i />
                <time>{time}</time>
                <span>{name}</span>
                <b>{dur}</b>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </section>
  );
}

function Play() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3 1.8v8.4L10.2 6 3 1.8Z" fill="currentColor" />
    </svg>
  );
}
function CursorIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14">
      <path d="M3 2.2 12.2 8.1 7.4 8.8 5.6 13.2 3 2.2Z" fill="currentColor" />
    </svg>
  );
}
function PlusIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14">
      <path d="M7.2 3h1.6v4.2H13v1.6H8.8V13H7.2V8.8H3V7.2h4.2V3Z" fill="currentColor" />
    </svg>
  );
}
function ReturnIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14">
      <path d="M6.2 4.2 3 7.2l3.2 3V8.2h4.2a2 2 0 0 1 0 4H8.2V13.6h2.2a3.4 3.4 0 0 0 0-6.8H6.2V4.2Z" fill="currentColor" />
    </svg>
  );
}
