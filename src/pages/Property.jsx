import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import ServiceList from '../components/ServiceList';
import { propertyPage } from '../data/content';

export default function Property() {
  const { hero, services, cta } = propertyPage;
  return (
    <>
      <PageHero headline={hero.headline} sub={hero.sub} image={hero.image} imageAlt={hero.imageAlt} />
      <section className="section">
        <div className="container">
          <ServiceList items={services} />
          <div style={{ marginTop: 'var(--s-7)' }}>
            <Link to={cta.to} className="btn btn--plum">
              {cta.label}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
