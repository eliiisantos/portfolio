import type { ReactElement } from "react";
import { Link } from "react-router-dom";
import { projects, type Project, type VisualKind } from "../data";

const occupied = [1, 4, 5, 6, 8, 11, 13, 17, 18, 21];

const calendar: Record<number, string> = {
  1: "a", 4: "b", 7: "c", 10: "a", 13: "b", 15: "b",
  17: "c", 20: "a", 24: "c", 27: "b", 29: "a", 33: "c",
};

const beads = ["#E58AB8", "#F2B84B", "#6FB7E6"];

function Parking() {
  return (
    <div className="g g6">
      {Array.from({ length: 24 }, (_, i) => (
        <i key={i} className={occupied.includes(i) ? "o" : undefined} />
      ))}
    </div>
  );
}

function Calendar() {
  return (
    <div className="g g7">
      {Array.from({ length: 35 }, (_, i) => (
        <i key={i} className={calendar[i]} />
      ))}
    </div>
  );
}

function Phone() {
  return (
    <svg className="drawing" viewBox="0 0 420 230" aria-hidden="true">
      <rect className="d-card" x="150" y="10" width="120" height="212" rx="16" />
      <path className="d-shield" d="M210 44l30 11v24c0 18-13 31-30 39-17-8-30-21-30-39V55z" />
      <path className="d-check" d="M197 82l9 9 16-18" />
      <rect className="d-bar" x="170" y="140" width="80" height="10" rx="5" />
      <rect className="d-bar" x="170" y="162" width="80" height="10" rx="5" />
      <rect className="d-bar" x="170" y="184" width="54" height="10" rx="5" />
    </svg>
  );
}

function Network() {
  return (
    <svg className="drawing" viewBox="0 0 420 230" aria-hidden="true">
      <path className="d-line" d="M210 118L70 52M210 118L350 52M210 118L70 186M210 118L350 186M210 118L210 30" />
      <rect className="d-accent" x="186" y="102" width="48" height="32" rx="6" />
      {[[70, 52], [350, 52], [70, 186], [350, 186], [210, 30]].map(([x, y]) => (
        <circle key={`${x}-${y}`} className="d-node" cx={x} cy={y} r="15" />
      ))}
    </svg>
  );
}

function Catalog() {
  return (
    <svg className="drawing" viewBox="0 0 420 230" aria-hidden="true">
      {[26, 155, 284].map((x, i) => (
        <g key={x}>
          <rect className="d-card" x={x} y="20" width="110" height="192" rx="8" />
          <circle className="d-beads" cx={x + 55} cy="86" r="32" stroke={beads[i]} />
          <rect className="d-bar" x={x + 20} y="150" width="70" height="10" rx="5" />
          <rect className="d-bar" x={x + 20} y="172" width="44" height="10" rx="5" />
        </g>
      ))}
    </svg>
  );
}

const drawings: Record<VisualKind, () => ReactElement> = {
  parking: Parking,
  calendar: Calendar,
  phone: Phone,
  network: Network,
  catalog: Catalog,
};

function Visual({ project }: { project: Project }) {
  if (project.soon) {
    return <div className="soon">Coming soon</div>;
  }

  if (project.image) {
    const alt = `${project.title} screenshot`;

    if (project.fit === "phone") {
      return (
        <div className="phone-wrap">
          <div className="phone">
            <img src={project.image} alt={alt} />
          </div>
        </div>
      );
    }

    if (project.fit === "rotate") {
      return (
        <div className="rot">
          <img src={project.image} alt={alt} />
        </div>
      );
    }

    return <img className="shot" src={project.image} alt={alt} />;
  }

  const Drawing = drawings[project.visual];
  return <Drawing />;
}

function ProjectCard({ p }: { p: Project }) {
  const links = p.links.filter((l) => l.href);

  return (
    <article className={p.wide ? "card project wide" : "card project"}>
      <div className="cb">
        <div className="lights" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="cb-title">{p.label}</span>
        <em>{p.status}</em>
      </div>
      <div className="pbody">
        <div className="vz">
          <Visual project={p} />
        </div>
        <div className="bd">
          {p.role && <div className="role">{p.role}</div>}
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <div className="tags">
            {p.tags.map((t) => (
              <span className="t" key={t}>
                {t}
              </span>
            ))}
          </div>
          <div className="project-links">
            {p.caseStudy && (
              <Link to={`/projects/${p.caseStudy}`} className="go">
                View case study →
              </Link>
            )}
            {links.map((l) => (
              <a key={l.label} href={l.href} className="go" target="_blank" rel="noreferrer">
                {l.label} →
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="container section">
      <div className="eyebrow">Work</div>
      <h2 className="h2">Selected projects</h2>
      <div className="cards">
        {projects.map((p) => (
          <ProjectCard key={p.title} p={p} />
        ))}
      </div>
    </section>
  );
}