import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { aboutPage } from '../data/content';
import './About.css';

export default function About() {
  const { hero, mission, vision, story, impact } = aboutPage;
  return (
    <>
      <PageHero headline={hero.headline} sub={hero.sub} />

      <section className="section">
        <div className="container about-grid">
          <Reveal variant="left">
            <h2 className="about-block__heading">{mission.heading}</h2>
            <p className="about-block__copy measure">{mission.copy}</p>
          </Reveal>
          <Reveal variant="right" delay={80}>
            <h2 className="about-block__heading">{vision.heading}</h2>
            <p className="about-block__copy measure">{vision.copy}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <Reveal as="h2">{story.heading}</Reveal>
          <div style={{ marginTop: 'var(--s-5)' }}>
            {story.paragraphs.map((p, i) => (
              <Reveal as="p" key={i} className="about-block__copy measure" delay={i * 70}>
                {p}
              </Reveal>
            ))}
          </div>

          <div className="about-impact">
            {impact.items.map((item, i) => (
              <Reveal as="div" key={item.label} className="about-impact__item" delay={i * 60}>
                <div className="label">{item.label}</div>
                <div className="value">{item.value}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
