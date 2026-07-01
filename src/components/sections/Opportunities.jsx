import { Link } from 'react-router-dom';
import { opportunities } from '../../data/content';
import { ArrowIcon } from '../icons';
import Reveal from '../Reveal';
import './sections.css';

export default function Opportunities() {
  return (
    <section className="section section--cream">
      <div className="container">
        <div className="opps__head">
          <div>
            <Reveal as="h2">Current Opportunities</Reveal>
            <Reveal as="p" className="lead" delay={60}>
              Casting calls, network events, and workshops happening now.
            </Reveal>
          </div>
          <Reveal delay={100}>
            <Link to="/resources#events" className="link-arrow">
              All events <ArrowIcon />
            </Link>
          </Reveal>
        </div>

        <div className="opps__track">
          {opportunities.map((o, i) => (
            <Reveal as="article" key={o.id} className="opp-card" delay={i * 80} variant="scale">
              <img className="opp-card__img" src={o.image} alt={o.imageAlt} loading="lazy" />
              <div className="opp-card__body">
                <span className="opp-card__tag">{o.tag}</span>
                <h3 className="pillar__name" style={{ fontSize: '1.1rem' }}>
                  {o.title}
                </h3>
                <span className="opp-card__date">{o.date}</span>
                <p className="opp-card__copy">{o.copy}</p>
                <Link to={o.to} className="link-arrow opp-card__link">
                  Details <ArrowIcon />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
