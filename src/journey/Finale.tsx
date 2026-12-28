import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { WEDDING } from './config';
import { Monogram } from './Ornaments';
import { Petals } from './Petals';

export function Finale() {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: ref.current, start: 'top 60%', once: true } })
        .from('.finale-couple', { autoAlpha: 0, scale: 0.85, duration: 1.6, ease: 'power3.out' })
        .from('.finale-line', { autoAlpha: 0, y: 20, duration: 1.4, ease: 'power3.out' }, 0.6)
        // the crest settles into place, then catches the light
        .from('.finale .monogram', { autoAlpha: 0, scale: 0.82, y: 24, duration: 1.8, ease: 'power3.out' }, 1.1)
        .to('.mono-shine i', { xPercent: 430, duration: 1.8, ease: 'power2.inOut' }, 2.4);
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="finale" ref={ref} aria-label="Until we meet">
      <img className="finale-bg" src="/journey/scene-hotel.webp" alt="" loading="lazy" />
      <div className="finale-sun" />
      <div className="finale-inner">
        <p className="finale-line script">{WEDDING.closingLine}</p>
        <Monogram a={WEDDING.monogram[0]} b={WEDDING.monogram[1]} />
      </div>
      <Petals count={10} />
    </section>
  );
}
