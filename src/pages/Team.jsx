import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { teamPage } from '../data/content';
import './Team.css';

export default function Team() {
  const { hero, members, culture } = teamPage;
  return (
    <>
      <PageHero headline={hero.headline} sub={hero.sub} />

      <section className="section">
        <div className="container">
          <div className="team-grid">
            {members.map((m, i) => (
              <Reveal as="article" key={m.name} delay={i * 60}>
                <div className="team-card__avatar" aria-hidden="true">
                  {m.initials}
                </div>
                <h3 className="team-card__name">{m.name}</h3>
                <p className="team-card__role">{m.role}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="team-culture" delay={200}>
            <h2>{culture.heading}</h2>
            <p className="about-block__copy" style={{ marginTop: 'var(--s-4)', color: 'var(--ink-soft)' }}>
              {culture.copy}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
