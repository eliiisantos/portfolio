const W = 1200;
const H = 240;

const layers = Array.from({ length: 6 }, (_, k) => {
  const base = 62 + k * 26;
  const amp = 22 - k * 2;
  const freq = 1 / (150 + k * 30);
  const phase = k * 1.3;
  const pts: string[] = [];
  for (let x = 0; x <= W + 8; x += 8) {
    const y =
      base +
      amp * Math.sin(x * freq + phase) +
      7 * Math.sin(x * freq * 2.3 + phase * 2);
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return pts.join(" ");
});

export default function Strata() {
  return (
    <div className="strata" aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        {layers.map((pts, k) => (
          <g key={k}>
            <polygon className={`st st-${k}`} points={`${pts} ${W},${H} 0,${H}`} />
            <polyline className={k === 2 ? "st-edge acc" : "st-edge"} points={pts} />
          </g>
        ))}
      </svg>
    </div>
  );
}