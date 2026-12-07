import { useMemo, useState } from "react";

const TIERS = [
  {
    id: "starter",
    name: "Starter",
    price: 29,
    runs: 3000,
    cta: "Start free",
    features: ["3,000 runs a month", "10 workflows", "7 days of run history", "email support"],
  },
  {
    id: "team",
    name: "Team",
    price: 89,
    runs: 30000,
    popular: true,
    cta: "Start free",
    features: [
      "30,000 runs a month",
      "unlimited workflows",
      "90 days of run history",
      "Slack approvals and code steps",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    price: 290,
    runs: 300000,
    cta: "Talk to us",
    talk: true,
    features: [
      "300,000 runs a month",
      "single sign on and audit log",
      "1 year of run history",
      "named engineer, 4 hour response",
    ],
  },
];

const MIN = Math.log(3000);
const MAX = Math.log(300000);

function runsFromSlider(value) {
  const t = Number(value) / 1000;
  const raw = Math.exp(MIN + t * (MAX - MIN));
  return Math.round(raw / 1000) * 1000;
}

function sliderFromRuns(runs) {
  return Math.round(((Math.log(runs) - MIN) / (MAX - MIN)) * 1000);
}

export default function Pricing({ onStart, onTalk }) {
  const [runs, setRuns] = useState(30000);
  const tier = useMemo(() => {
    if (runs >= 100000) return TIERS[2];
    if (runs >= 10000) return TIERS[1];
    return TIERS[0];
  }, [runs]);

  return (
    <section className="band" id="pricing">
      <div className="split head-split reveal">
        <div>
          <p className="badge">
            <i />
            pricing
          </p>
          <h2>
            You pay for runs, not <em className="strike">for seats.</em>
          </h2>
        </div>
        <p className="aside">
          Invite the whole team, add vendors, give everybody an account. No permission acrobatics
          to save $20.
        </p>
      </div>

      <div className="estimate reveal">
        <div className="glass estimate-main">
          <p>How many runs do you expect a month?</p>
          <input
            type="range"
            min="0"
            max="1000"
            value={sliderFromRuns(runs)}
            aria-label="Expected runs per month"
            style={{ "--p": `${sliderFromRuns(runs) / 10}%` }}
            onChange={(e) => setRuns(runsFromSlider(e.target.value))}
          />
          <div className="estimate-scale">
            <span>3,000</span>
            <span>30,000</span>
            <span>300,000</span>
          </div>
        </div>
        <aside className={`glass estimate-plan ${tier.popular ? "featured" : ""}`}>
          <p>{tier.name}</p>
          <strong>${tier.price}</strong>
          <span>a month</span>
          <em>{tier.runs.toLocaleString("en-US")} runs included</em>
          <button
            className="btn btn-lime"
            type="button"
            onClick={() => (tier.talk ? onTalk(tier.name) : onStart(tier.name))}
          >
            {tier.cta}
          </button>
        </aside>
      </div>

      <div className="tiers">
        {TIERS.map((item) => {
          const active = item.id === tier.id;
          return (
            <article key={item.id} className={`glass tier ${active ? "featured" : ""} ${item.popular ? "popular" : ""}`}>
              <header>
                <h3>{item.name}</h3>
                {item.popular && <span className="picked">most picked</span>}
              </header>
              <p className="price">
                <strong>${item.price}</strong>
                <span>a month</span>
              </p>
              <ul>
                {item.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <button
                className={`btn ${item.popular ? "btn-lime" : "btn-ghost"}`}
                type="button"
                onClick={() => (item.talk ? onTalk(item.name) : onStart(item.name))}
              >
                {item.cta}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
