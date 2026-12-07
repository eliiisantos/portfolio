import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import CastleLoader from "../castle/CastleLoader";

const CastleMode = lazy(() => import("../castle/CastleMode"));

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export default function Layout() {
  const [castle, setCastle] = useState(false);
  const exit = useCallback(() => setCastle(false), []);

  useEffect(() => {
    let i = 0;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCastle(false);
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (k === KONAMI[i]) {
        i++;
        if (i === KONAMI.length) {
          i = 0;
          setCastle(true);
        }
      } else {
        i = k === KONAMI[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="page">
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
      {!castle && (
        <button
          type="button"
          className="castle-btn"
          onClick={() => setCastle(true)}
          aria-label="Enter the castle"
          title="Enter the castle"
        >
          無限
        </button>
      )}
      {castle && (
        <Suspense fallback={<CastleLoader fade />}>
          <CastleMode onExit={exit} />
        </Suspense>
      )}
    </>
  );
}