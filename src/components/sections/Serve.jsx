import { serve } from '../../data/content';
import Reveal from '../Reveal';
import './sections.css';

export default function Serve() {
  return (
    <section className="section section--tight">
      <div className="container">
        <Reveal as="h2">Who We Serve</Reveal>

        <div className="serve__row">
          {serve.map((s, i) => (
            <Reveal as="div" key={s.id} className="serve__item" delay={i * 60}>
              <div className="serve__name">{s.name}</div>
              <p className="serve__copy">{s.copy}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
