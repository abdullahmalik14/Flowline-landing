import { useState } from "react";
import { Wordmark } from "./Mark.jsx";
import { scrollToId } from "../scroll.js";

const LINKS = [
  { href: "#product", label: "Product" },
  { href: "#how", label: "How it works" },
  { href: "#customers", label: "Customers" },
  { href: "#pricing", label: "Pricing" },
];

export default function Nav({ onStart }) {
  const [open, setOpen] = useState(false);

  const go = (href) => {
    setOpen(false);
    scrollToId(href);
  };

  return (
    <header className="nav">
      <a
        className="nav-logo"
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          go("#top");
        }}
      >
        <Wordmark />
      </a>

      <nav className="nav-links" aria-label="Primary">
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => {
              e.preventDefault();
              go(link.href);
            }}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="nav-right">
        <span className="status-pill">
          <i />
          all systems normal
        </span>
        <button className="btn btn-lime" type="button" onClick={onStart}>
          Start free
        </button>
        <button
          className="nav-burger"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      {open && (
        <div className="nav-sheet">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                go(link.href);
              }}
            >
              {link.label}
            </a>
          ))}
          <span className="status-pill">
            <i />
            all systems normal
          </span>
        </div>
      )}
    </header>
  );
}
