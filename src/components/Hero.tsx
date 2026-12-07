import { site } from "../data";
import Strata from "./Strata";

export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <div className="eyebrow">{site.eyebrow}</div>
            <h1 className="hero-title">{site.headline}</h1>
            <p className="hero-sub">{site.bio}</p>
            <div className="actions">
              <a href="#work" className="btn btn-primary">
                View my work
              </a>
              <a href={`mailto:${site.email}`} className="btn btn-ghost">
                Email me
              </a>
            </div>
            {site.resume && (
              <div className="resume-row">
                <a href={site.resume} className="resume-link" target="_blank" rel="noreferrer">
                  View résumé
                </a>
              </div>
            )}
          </div>
          <div className="card profile">
            <img src="/pic.jpeg" alt={site.name} />
            <div className="kv">
              <span>Name</span>
              <b>{site.name}</b>
            </div>
            <div className="kv">
              <span>Role</span>
              <b>{site.role}</b>
            </div>
            <div className="kv">
              <span>Education</span>
              <b>{site.education}</b>
            </div>
            <div className="kv">
              <span>Status</span>
              <b className="ok">{site.status}</b>
            </div>
          </div>
        </div>
      </section>

      <Strata />
    </>
  );
}