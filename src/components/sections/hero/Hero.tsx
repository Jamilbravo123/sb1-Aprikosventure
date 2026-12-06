import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reduceMotion } from '../../../lib/gsap';
import HeroBackground from './HeroBackground';
import HeroContent from './HeroContent';
import HeroCorridor from './HeroCorridor';
import HeroProof from './HeroProof';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current || reduceMotion) return;

    // The hero recedes as the portfolio scrolls in
    gsap.to(containerRef.current.querySelector('.hero-inner'), {
      scrollTrigger: {
        trigger: containerRef.current,
        start: '35% top',
        end: 'bottom top',
        scrub: true,
      },
      opacity: 0.15,
      y: -40,
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <HeroBackground />

      <div className="hero-inner relative z-10 flex flex-1 flex-col">
        <div className="shell relative flex flex-1 items-center pt-36 pb-14 sm:pt-40 lg:pb-16">
          {/* Offices on the globe — desktop only; small screens get the city line in HeroContent */}
          <div className="hero-corridor pointer-events-none absolute -right-8 top-1/2 hidden aspect-square w-[min(52vw,740px)] -translate-y-[36%] lg:block xl:-right-14">
            <HeroCorridor />
          </div>
          <HeroContent />
        </div>

        <HeroProof />
      </div>
    </div>
  );
}
