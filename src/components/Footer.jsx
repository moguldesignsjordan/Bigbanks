import { Link } from 'react-router-dom';
import { footer, site } from '../data/content';
import { Logomark } from './icons';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div>
          <Link to="/" className="footer__brand">
            <Logomark size={30} />
            <span>Big Banks Biz</span>
          </Link>
          <p className="footer__tagline">{footer.tagline}</p>
          <div className="footer__socials">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Quick links">
          <div className="footer__heading">Quick Links</div>
          <div className="footer__list">
            {footer.quickLinks.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
          </div>
        </nav>

        <nav aria-label="Services">
          <div className="footer__heading">Services</div>
          <div className="footer__list">
            {footer.services.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
          </div>
        </nav>

        <div>
          <div className="footer__heading">Connect</div>
          <div className="footer__list">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <span>{site.city}</span>
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn--gold btn--sm" style={{ marginTop: '8px', width: 'fit-content' }}>
              Book Consultation
            </a>
          </div>
        </div>
      </div>

      <div className="container footer__bottom">
        <p className="footer__disclaimer">{footer.disclaimer}</p>
      </div>
    </footer>
  );
}
