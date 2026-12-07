import { Link } from "react-router-dom";
import { site } from "../data";
import { useTheme } from "../useTheme";

export default function Header() {
  const { theme, toggle } = useTheme();

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          {site.brand}
        </Link>
        <nav className="nav-links">
          <a href="/#work">Work</a>
          <a href="/#skills">Skills</a>
          <a href="/#training">Training</a>
          <a href="/#contact">Contact</a>
          <button
            type="button"
            className="theme-btn"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </nav>
      </div>
    </header>
  );
}