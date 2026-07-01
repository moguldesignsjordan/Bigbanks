import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { nav, site } from '../data/content';
import { Logomark, MenuIcon, CloseIcon } from './icons';
import './Header.css';

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    return () => document.body.classList.remove('no-scroll');
  }, [open]);

  return (
    <>
    <header className="header">
      <div className="container container-wide header__bar">
        <Link to="/" className="header__brand" aria-label={`${site.name} — Home`}>
          <Logomark />
          <span>Big Banks Biz</span>
        </Link>

        <nav className="header__nav" aria-label="Primary">
          <ul>
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'}>
                  {item.shortLabel || item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn--gold btn--sm header__cta">
            Book Consultation
          </a>
          <button
            type="button"
            className="header__toggle"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </div>
    </header>

    {createPortal(
      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="mobile-menu__top">
          <Link to="/" className="header__brand" style={{ color: 'var(--ink-on-plum)' }} onClick={() => setOpen(false)}>
            <Logomark />
            <span>Big Banks Biz</span>
          </Link>
          <button type="button" className="mobile-menu__close" aria-label="Close menu" onClick={() => setOpen(false)}>
            <CloseIcon />
          </button>
        </div>

        <nav className="mobile-menu__nav" aria-label="Mobile primary">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mobile-menu__foot">
          <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn--gold">
            Book Consultation
          </a>
          <a href={`mailto:${site.email}`} className="btn btn--ghost-light">
            {site.email}
          </a>
        </div>
      </div>,
      document.body
    )}
    </>
  );
}
