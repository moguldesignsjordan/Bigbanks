import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { contactPage, site } from '../data/content';
import './Contact.css';

export default function Contact() {
  const { hero, reasons } = contactPage;
  return (
    <>
      <PageHero headline={hero.headline} sub={hero.sub} />
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {reasons.map((r, i) => (
              <Reveal as="article" key={r.id} id={r.id} className="reason-card" delay={i * 70}>
                <h3>{r.name}</h3>
                <p className="reason-card__copy">{r.copy}</p>
                <a
                  href={r.cta.to}
                  target={r.cta.external ? '_blank' : undefined}
                  rel={r.cta.external ? 'noopener noreferrer' : undefined}
                  className="btn btn--plum btn--sm"
                  style={{ alignSelf: 'flex-start' }}
                >
                  {r.cta.label}
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal className="contact-direct" delay={280}>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <span style={{ color: 'var(--ink-soft)' }}>{site.city}</span>
          </Reveal>
        </div>
      </section>
    </>
  );
}
