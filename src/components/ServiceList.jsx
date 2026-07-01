import Reveal from './Reveal';
import './ServiceList.css';

export default function ServiceList({ items }) {
  return (
    <div className="service-list">
      {items.map((item, i) => (
        <Reveal as="div" key={item.id} className="service-list__row" delay={Math.min(i * 40, 240)} id={item.id}>
          <h3 className="service-list__name">{item.name}</h3>
          <p className="service-list__copy">{item.copy}</p>
        </Reveal>
      ))}
    </div>
  );
}
