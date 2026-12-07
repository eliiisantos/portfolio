import { site } from "../data";

export default function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container footer-inner">
        <div className="eyebrow">Contact</div>
        <h2 className="footer-title">Let’s work together.</h2>
        <div className="footer-contact">
          <a href={`mailto:${site.email}`} className="footer-mail">
            {site.email}
          </a>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <div className="footer-links">
            {site.github && (
              <a href={site.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            )}
            {site.linkedin && (
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            )}
            {site.resume && (
              <a href={site.resume} target="_blank" rel="noreferrer">
                View résumé
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}