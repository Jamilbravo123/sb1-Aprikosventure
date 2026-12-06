import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reduceMotion } from '../../../lib/gsap';
import HeroHeading from './HeroHeading';
import { OFFICES, useOfficeTimes } from './offices';

export default function HeroContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const times = useOfficeTimes();

  useGSAP(() => {
    if (!containerRef.current || reduceMotion) return;

    gsap.from(containerRef.current.querySelectorAll('.hero-fade'), {
      y: 14,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power2.out',
      delay: 0.55,
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative z-10 w-full max-w-[820px]">
      <p className="hero-fade eyebrow mb-7 sm:mb-8">Regulated Industries, Frontier Markets</p>

      <HeroHeading />

      <p className="hero-fade mt-7 max-w-[34ch] text-[18px] leading-[1.6] text-mist sm:max-w-[44ch] sm:text-[19px]">
        A cross-border venture builder co-founding regulated companies in digital assets, health and proptech.
      </p>

      <div className="hero-fade mt-10 flex flex-col gap-3.5 sm:flex-row">
        <a href="#ventures" className="btn-primary">
          Explore Ventures
        </a>
        <a href="#contact" className="btn-ghost">
          Get in Touch
        </a>
      </div>

      {/* Offices with local time — the globe carries this on desktop */}
      <ul className="hero-fade mt-10 flex flex-wrap gap-x-6 gap-y-2 lg:hidden" aria-label="Offices">
        {OFFICES.map(({ name }) => (
          <li key={name} className="text-[13px] font-medium text-paper">
            {name}
            {times[name] && <span className="ml-2 font-normal tabular-nums text-ash">{times[name]}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
