import { Wordmark, Mark } from "./Mark.jsx";
import { scrollToId } from "../scroll.js";

const COLUMNS = [
  {
    title: "product",
    links: [
      ["Canvas", "#how"],
      ["Apps", "#product"],
      ["Run history", "#record"],
      ["Pricing", "#pricing"],
    ],
  },
  {
    title: "learn",
    links: [
      ["Docs", "#how"],
      ["Templates", "#product"],
      ["Changelog", "#record"],
      ["Status", "#top"],
    ],
  },
  {
    title: "company",
    links: [
      ["About", "#contact"],
      ["Careers", "#contact"],
      ["Security", "#reliability"],
      ["Contact", "#contact"],
    ],
  },
  {
    title: "legal",
    links: [
      ["Privacy", "#contact"],
      ["Terms", "#contact"],
      ["Cookies", "#contact"],
    ],
  },
];

export function FinalCta() {
  const submit = (e) => {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    const body = encodeURIComponent(`Work email: ${email}\n\nThe task I hate most:`);
    window.location.href = `mailto:info@flowline.com?subject=${encodeURIComponent("The task I hate most")}&body=${body}`;
  };

  return (
    <section className="band close-band" id="contact">
      <div className="close-grid reveal">
        <article className="glass close-brand">
          <Wordmark />
          <Mark size={120} className="ghost-mark" />
          <p>
            Automation for the work that lives
            <br />
            between your tools.
          </p>
          <footer>
            <span>stay in touch</span>
            <span className="socials">
              <a href="mailto:info@flowline.com" aria-label="Email">in</a>
              <a href="https://flowline.com" aria-label="Flowline site">x</a>
              <a href="mailto:info@flowline.com" aria-label="GitHub note">gh</a>
              <a href="mailto:info@flowline.com" aria-label="Discord note">dc</a>
            </span>
          </footer>
        </article>

        <article className="close-lime">
          <p>what now</p>
          <h2>
            Pick the task you <em>hate</em> most.
          </h2>
          <p className="close-copy">
            Bring one job nobody enjoys doing by hand. If Flowline cannot run it by the end of
            the trial, we will tell you so.
          </p>
          <form onSubmit={submit}>
            <label className="sr" htmlFor="work-email">
              Work email
            </label>
            <input id="work-email" name="email" type="email" required placeholder="Work email" />
            <button className="btn btn-dark" type="submit">
              Start free
            </button>
          </form>
        </article>
      </div>
    </section>
  );
}

export function Footer() {
  const go = (href, event) => {
    event.preventDefault();
    scrollToId(href);
  };

  return (
    <footer className="footer">
      <ul className="trust">
        <li>
          <i /> all systems normal
        </li>
        <li>
          <i /> 99% pass on the first attempt
        </li>
        <li>
          <i /> three regions, no cross border hops
        </li>
      </ul>

      <div className="footer-grid">
        <div className="footer-brand">
          <span className="wordmark footer-name">
            <Mark />
            <span>Flowline</span>
          </span>
          <p>
            Independent, profitable, and boring on purpose
            <br />
            since 2024.
          </p>
          <p className="meta">SOC 2 Type II / audit log / data residency</p>
          <p className="meta">
            <a href="https://flowline.com">flowline.com</a>
            <span> · </span>
            <a href="mailto:info@flowline.com">info@flowline.com</a>
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p>{col.title}</p>
            <ul>
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} onClick={(e) => go(href, e)}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <span>2026, all rights reserved</span>
        <span>built in Lisbon and Kraków</span>
      </div>
    </footer>
  );
}
