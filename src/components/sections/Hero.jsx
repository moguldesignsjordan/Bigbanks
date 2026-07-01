import { Link } from 'react-router-dom';
import { hero } from '../../data/content';
import Reveal from '../Reveal';
import { ArrowIcon } from '../icons';
import './sections.css';

export default function Hero() {
  return (
    <section className="hero">
      <img className="hero__bg drift" src={hero.image} alt={hero.imageAlt} />
      <div className="hero__scrim" />
      <div className="container hero__content">
        <Reveal as="h1" className="hero__headline">
          {hero.headline}
        </Reveal>
        <Reveal as="p" className="hero__sub" delay={80}>
          {hero.sub}
        </Reveal>
        <Reveal className="hero__ctas" delay={160}>
          {hero.ctas.map((cta) =>
            cta.external ? (
              <a key={cta.label} href={cta.to} target="_blank" rel="noopener noreferrer" className={`btn btn--${cta.variant}`}>
                {cta.label}
                {cta.variant === 'gold' && <ArrowIcon />}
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
