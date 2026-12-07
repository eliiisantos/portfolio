import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { caseStudies, type Screen } from "../caseStudies";

export default function CaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const study = caseStudies.find((c) => c.slug === slug);
  const [open, setOpen] = useState<Screen | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpen(null);
  }, [slug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  if (!study) {
    return (
      <div className="container">
        <Link to="/" className="back-link">
          ← Back to portfolio
        </Link>
        <h1 className="cs-title">Project not found</h1>
      </div>
    );
  }

  return (
    <>
      <div className="container">
        <Link to="/" className="back-link">
          ← Back to portfolio
        </Link>
        <h1 className="cs-title">{study.title}</h1>
        <p className="cs-meta">{study.meta}</p>
        <p className="cs-lede">{study.lede}</p>

        <div className="eyebrow">{study.galleryTitle}</div>
        <p className="cs-sub">{study.gallerySub}</p>

        <div className="gallery">
          {study.screens.map((s) => (
            <button
              key={s.src}
              type="button"
              className="gallery-item"
              onClick={() => setOpen(s)}
            >
              <img src={s.src} alt={s.alt} />
              <span className="caption">{s.title}</span>
            </button>
          ))}
        </div>
      </div>

      {open && (
        <div
          className="lightbox"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(null);
          }}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setOpen(null)}
            aria-label="Close"
          >
            ✕
          </button>
          <img src={open.src} alt={open.alt} />
        </div>
      )}
    </>
  );
}