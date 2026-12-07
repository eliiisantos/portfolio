import { useEffect, useRef, useState } from "react";
import { createCastle } from "./scene";
import CastleLoader from "./CastleLoader";

export default function CastleMode({ onExit }: { onExit: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const exitRef = useRef(onExit);
  const [intro, setIntro] = useState(true);
  const [note, setNote] = useState(false);
  const [floor, setFloor] = useState("01");

  useEffect(() => {
    exitRef.current = onExit;
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-castle", "on");

    const t1 = window.setTimeout(() => setIntro(false), 1800);
    const t2 = window.setTimeout(() => setNote(true), 2800);
    const t3 = window.setTimeout(() => setNote(false), 6600);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") exitRef.current();
    };
    window.addEventListener("keydown", onKey);

    let castle: { dispose: () => void } | null = null;
    try {
      if (canvasRef.current) castle = createCastle(canvasRef.current, setFloor);
    } catch {
      castle = null;
    }

    return () => {
      document.documentElement.removeAttribute("data-castle");
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.removeEventListener("keydown", onKey);
      if (castle) castle.dispose();
    };
  }, []);

  return (
    <>
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <filter id="rough">
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" />
        </filter>
      </svg>
      <canvas ref={canvasRef} className="castle-canvas" aria-hidden="true" />
      <div className="castle-vig" aria-hidden="true" />
      <div className="castle-grain" aria-hidden="true" />
      <div className="castle-hud" aria-hidden="true">
        FLOOR<b>{floor}</b>
      </div>
      <button type="button" className="castle-exit" onClick={onExit}>
        Back to normal
      </button>
      <CastleLoader off={!intro} />
      <div className={note ? "castle-note on" : "castle-note"} role="status">
        <b>Welcome back, Player.</b>
        The castle shifted while you were away.
      </div>
    </>
  );
}