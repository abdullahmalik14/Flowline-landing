import Mark from "./Mark.jsx";
import { scrollToId } from "../scroll.js";

export default function Nav() {
  const go = (id) => (e) => {
    e.preventDefault();
    scrollToId(id);
  };
  return (
    <header className="nav">
      <div className="nav-in">
        <a href="#top" className="brand" onClick={go("#top")}>
          <Mark size={22} />
          <span>Flowline</span>
        </a>
        <nav className="nav-links" aria-label="Main">
          <a href="#product" onClick={go("#product")}>Product</a>
          <a href="#how" onClick={go("#how")}>How it works</a>
          <a href="#customers" onClick={go("#customers")}>Customers</a>
          <a href="#pricing" onClick={go("#pricing")}>Pricing</a>
        </nav>
        <div className="nav-right">
          <span className="status-pill mono">
            <i className="live-dot" />
            all systems normal
          </span>
          <a href="#start" className="btn btn-lime btn-sm" onClick={go("#start")}>
            Start free
          </a>
        </div>
      </div>
    </header>
  );
}
