import { useState } from "react";
import { skills } from "../data";

const A = 120;
const B = 69;
const T = 22;
const PITCH = 84;
const TOP = 100;
const CX = 170;

const pts = (...p: number[][]) => p.map(([x, y]) => `${x},${y}`).join(" ");

function Slab({ cy }: { cy: number }) {
  return (
    <>
      <polygon
        className="sl-l"
        points={pts([CX - A, cy], [CX, cy + B], [CX, cy + B + T], [CX - A, cy + T])}
      />
      <polygon
        className="sl-r"
        points={pts([CX + A, cy], [CX, cy + B], [CX, cy + B + T], [CX + A, cy + T])}
      />
      <polygon
        className="sl-t"
        points={pts([CX, cy - B], [CX + A, cy], [CX, cy + B], [CX - A, cy])}
      />
    </>
  );
}

export default function Skills() {
  const [active, setActive] = useState<number | null>(null);

  const groups = [
    ...skills.filter((s) => s.title === "Front end"),
    ...skills.filter((s) => s.title !== "Front end"),
  ];

  const bottom = TOP + (groups.length - 1) * PITCH + B + T;
  const height = bottom + 40;

  return (
    <section id="skills" className="container section">
      <div className="eyebrow">Skills</div>
      <h2 className="h2">What I work with</h2>
      <p className="stack-sub">An isometric stack, one slab per layer. Hover a slab to lift it.</p>

      <div className="stack-wrap">
        <svg
          className="stack-svg"
          width="400"
          height={height}
          viewBox={`0 0 400 ${height}`}
          aria-hidden="true"
        >
          <ellipse className="sl-shadow" cx={CX} cy={bottom + 1} rx="150" ry="22" />
          {groups.map((g, i) => {
            const cy = TOP + i * PITCH;
            const cls = ["sl", i === 0 ? "acc" : "", active === i ? "up" : ""]
              .filter(Boolean)
              .join(" ");
            return (
              <g key={g.title}>
                <line className="sl-conn" x1={CX + A + 8} y1={cy} x2="396" y2={cy} />
                <g
                  className={cls}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                >
                  <Slab cy={cy} />
                </g>
              </g>
            );
          })}
        </svg>

        <div className="layer-rows">
          {groups.map((g, i) => (
            <div
              className="layer-row"
              key={g.title}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              <span className={i === 0 ? "layer-label acc" : "layer-label"}>{g.title}</span>
              <div>
                {g.items.map((item) => (
                  <span className="t" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}