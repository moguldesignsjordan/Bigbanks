import { useEffect, useRef } from 'react';

/**
 * Wraps children in a .reveal element observed via IntersectionObserver.
 * Content is visible by default (see motion.css); this only adds the
 * is-visible class once in view when html.js-motion is present.
 */
export default function Reveal({
  as: Tag = 'div',
  variant, // '', 'left', 'right', 'scale'
  delay = 0,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains('js-motion')) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const variantClass = variant ? `reveal--${variant}` : '';
  const style = delay ? { '--reveal-delay': `${delay}ms` } : undefined;

  return (
    <Tag ref={ref} className={`reveal ${variantClass} ${className}`.trim()} style={style} {...rest}>
      {children}
    </Tag>
  );
}
