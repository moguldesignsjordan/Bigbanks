import { testimonials } from '../../data/content';
import Reveal from '../Reveal';
import './sections.css';

export default function Proof() {
  return (
    <section className="section section--plum">
      <div className="container">
        <Reveal as="h2">Proof, not promises</Reveal>
        <Reveal as="p" className="lead" delay={60}>
          Real clients, real numbers, no fabricated results.
        </Reveal>

        <div className="proof__grid">
          {testimonials.map((t, i) => (
            <Reveal as="figure" key={t.id} className="proof-card" delay={i * 80}>
              <blockquote className="proof-card__quote">“{t.quote}”</blockquote>
              <figcaption className="proof-card__attr">
                <span className="proof-card__name">{t.name}</span>
                <span className="proof-card__role">{t.role}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
