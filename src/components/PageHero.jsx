import Reveal from './Reveal';
import './PageHero.css';

export default function PageHero({ headline, sub, image, imageAlt }) {
  return (
    <section className={`page-hero ${image ? 'page-hero--image' : ''}`}>
      {image && (
        <>
          <img className="page-hero__bg" src={image} alt={imageAlt || ''} />
          <div className="page-hero__scrim" />
        </>
      )}
      <div className="container page-hero__content">
        <Reveal as="h1">{headline}</Reveal>
        <Reveal as="p" className="lead" delay={70}>
          {sub}
        </Reveal>
      </div>
    </section>
  );
}
