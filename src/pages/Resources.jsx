import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { resourcesPage, site } from '../data/content';
import '../components/ServiceList.css';

export default function Resources() {
  const { hero, sections } = resourcesPage;
  return (
    <>
      <PageHero headline={hero.headline} sub={hero.sub} />
      <section className="section">
        <div className="container">
          <div className="service-list">
            {sections.map((s, i) => (
              <Reveal as="div" key={s.id} id={s.id} className="service-list__row" delay={Math.min(i * 40, 240)}>
                <h3 className="service-list__name">{s.name}</h3>
                <div>
                  <p className="service-list__copy">{s.copy}</p>
                  {s.id === 'academy' && (
                    <a
                      href={site.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--gold btn--sm"
                      style={{ marginTop: '14px' }}
                    >
                      {s.cta}
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
