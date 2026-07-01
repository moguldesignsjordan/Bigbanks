import { Link } from 'react-router-dom';
import { aboutTeaser } from '../../data/content';
import { ArrowIcon } from '../icons';
import Reveal from '../Reveal';
import './sections.css';

export default function AboutTeaser() {
  return (
    <section className="section">
      <div className="container about-teaser">
        <Reveal variant="left">
          <img className="about-teaser__img" src={aboutTeaser.image} alt={aboutTeaser.imageAlt} loading="lazy" />
        </Reveal>
        <Reveal variant="right" delay={80}>
          <span className="eyebrow">{aboutTeaser.eyebrow}</span>
          <h2 style={{ marginTop: '14px' }}>{aboutTeaser.headline}</h2>
          <p className="about-teaser__copy measure">{aboutTeaser.copy}</p>
          <Link to={aboutTeaser.to} className="btn btn--plum about-teaser__link">
            Our story <ArrowIcon />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
