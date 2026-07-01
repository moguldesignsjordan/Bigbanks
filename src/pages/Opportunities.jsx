import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { ArrowIcon } from '../components/icons';
import { opportunitiesPage } from '../data/content';
import './Opportunities.css';

export default function Opportunities() {
  const { hero, brands } = opportunitiesPage;
  return (
    <>
      <PageHero headline={hero.headline} sub={hero.sub} />
      <section className="section">
        <div className="container">
          <div className="brands-grid">
            {brands.map((b, i) => (
              <Reveal
                as="article"
                key={b.id}
                id={b.id}
                className={b.image ? 'brand-card' : 'brand-card brand-card--plain'}
                delay={i * 60}
              >
                {b.image && <img className="brand-card__img" src={b.image} alt={b.imageAlt} loading="lazy" />}
                <div className="brand-card__body">
                  <h3 className="brand-card__name">{b.name}</h3>
                  <p className="brand-card__copy">{b.copy}</p>
                  <Link to={`/contact?re=${b.id}`} className="link-arrow">
                    {b.cta} <ArrowIcon />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
