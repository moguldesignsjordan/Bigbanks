import PageHero from '../components/PageHero';
import ServiceList from '../components/ServiceList';
import { taxesPage, site } from '../data/content';

export default function Taxes() {
  const { hero, services } = taxesPage;
  return (
    <>
      <PageHero headline={hero.headline} sub={hero.sub} />
      <section className="section">
        <div className="container">
          <ServiceList items={services} />
          <div style={{ marginTop: 'var(--s-7)' }}>
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn--gold">
              Book Consultation
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
