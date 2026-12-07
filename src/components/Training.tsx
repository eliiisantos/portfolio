import { useEffect, useState } from "react";
import { certifications, ojt, training } from "../data";

type Doc = { src: string; alt: string };

export default function Training() {
  const [open, setOpen] = useState<Doc | null>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const education = training.filter((t) => t.label === "Education");
  const [first, ...rest] = ojt.summary;

  return (
    <section id="training" className="container section">
      <div className="eyebrow">Background</div>
      <h2 className="h2">Training &amp; certifications</h2>

      {education.map((t) => (
        <div className="edu" key={t.label}>
          <span>{t.label}</span>
          <b>{t.title}</b>
          <i>{t.meta}</i>
        </div>
      ))}

      <div className="tl">
        <div className="tl-row">
          <div className="tl-date">{ojt.period}</div>
          <div className="tl-mark">
            <i />
          </div>
          <div className="tl-body">
            <div className="card ojt">
              <div className="train-label">{ojt.org}</div>
              <div className="ojt-title">{ojt.title}</div>
              <div className="train-meta">{ojt.meta}</div>

              <div className="tl-docs">
                {ojt.docs.map((d) => (
                  <div key={d.src}>
                    <button
                      type="button"
                      className="doc-btn"
                      onClick={() => setOpen({ src: d.src, alt: d.alt })}
                    >
                      <img src={d.src} alt={d.alt} />
                    </button>
                    <div className="doc-cap">{d.caption}</div>
                  </div>
                ))}
              </div>

              <p className="ojt-text">{first}</p>
              {expanded &&
                rest.map((p) => (
                  <p className="ojt-text" key={p}>
                    {p}
                  </p>
                ))}
              {rest.length > 0 && (
                <button
                  type="button"
                  className="view-link"
                  onClick={() => setExpanded(!expanded)}
                  aria-expanded={expanded}
                >
                  {expanded ? "Hide the full summary" : "Read the full summary"}
                </button>
              )}
            </div>
          </div>
        </div>

        {certifications.map((c, i) => (
          <div
            className={i === certifications.length - 1 ? "tl-row last" : "tl-row"}
            key={c.title}
          >
            <div className="tl-date">{c.date}</div>
            <div className="tl-mark">
              <i />
            </div>
            <div className="tl-body">
              <div className="card tl-cert">
                <button
                  type="button"
                  className="doc-btn sm"
                  onClick={() => setOpen({ src: c.image, alt: c.alt })}
                >
                  <img src={c.image} alt={c.alt} />
                </button>
                <div className="tl-text">
                  <div className="tl-title">{c.title}</div>
                  <div className="tl-issuer">{c.issuer}</div>
                  <p className="tl-desc">{c.description}</p>
                </div>
                <button
                  type="button"
                  className="view-link"
                  onClick={() => setOpen({ src: c.image, alt: c.alt })}
                >
                  View certificate
                </button>
              </div>
            </div>
          </div>
        ))}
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
    </section>
  );
}