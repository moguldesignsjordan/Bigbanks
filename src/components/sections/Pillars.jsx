import { Link } from 'react-router-dom';
import { pillars } from '../../data/content';
import { pillarIcons, ArrowIcon } from '../icons';
import Reveal from '../Reveal';
import './sections.css';

export default function Pillars() {
  return (
    <section className="section">
      <div className="container">
        <Reveal as="h2">Core Solutions</Reveal>
        <Reveal as="p" className="lead" delay={60}>
          Four disciplines, one team — pick the door that matches where you are today.
        </Reveal>

        <div className="pillars__grid">
          {pillars.map((p, i) => {
            const Mark = pillarIcons[p.icon];
            return (
              <Reveal as="article" key={p.id} className="pillar" delay={i * 90}>
                <Mark className="pillar__mark" />
                <h3 className="pillar__name">{p.name}</h3>
                <p className="pillar__copy">{p.copy}</p>
                <Link to={p.to} className="link-arrow pillar__link">
                  Learn more <ArrowIcon />
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
