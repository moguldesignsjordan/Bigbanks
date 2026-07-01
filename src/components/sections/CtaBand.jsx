import { Link } from 'react-router-dom';
import { ctaBand } from '../../data/content';
import Reveal from '../Reveal';
import './sections.css';

export default function CtaBand() {
  return (
    <section className="section section--plum-deep cta-band">
      <div className="container">
        <Reveal as="h2">{ctaBand.headline}</Reveal>
        <Reveal as="p" className="cta-band__copy" delay={60}>
          {ctaBand.copy}
        </Reveal>
        <Reveal className="cta-band__ctas" delay={120}>
          {ctaBand.ctas.map((cta) =>
            cta.external ? (
              <a key={cta.label} href={cta.to} target="_blank" rel="noopener noreferrer" className={`btn btn--${cta.variant}`}>
                {cta.label}
              </a>
            ) : (
              <Link key={cta.label} to={cta.to} className={`btn btn--${cta.variant}`}>
                {cta.label}
              </Link>
            )
          )}
        </Reveal>
      </div>
    </section>
  );
}
