import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../../lib/gsap';
import HeroHeading from './HeroHeading';

const PROOF_POINTS = ['MiCA-notified token', 'Listed on NBX', 'MDR-certified devices', 'BaFin tied agent'];

export default function HeroContent() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    gsap.from(containerRef.current.querySelectorAll('.hero-fade'), {
      y: 15,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power2.out',
      delay: 0.8,
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative z-10 flex flex-col items-center justify-center px-4 sm:px-6 text-center">
      <div className="hero-fade flex flex-col items-center gap-1.5 mb-6">
        <span className="text-gold text-[10px] sm:text-[11px] tracking-[2.5px] sm:tracking-[5px] uppercase">
          Regulated Industries,<br className="sm:hidden" /> Frontier Markets
        </span>
        <span className="text-[#808080] text-[9px] sm:text-[10px] tracking-[3px] sm:tracking-[4px] uppercase">
          Oslo | Berlin | Lahore
        </span>
      </div>

      <HeroHeading />

      <p className="hero-fade text-[#999] text-base leading-relaxed max-w-[560px] mt-6">
        A cross-border venture builder co-founding regulated companies in digital assets, health and proptech.
      </p>

      <div className="hero-fade flex flex-col sm:flex-row gap-3.5 mt-10 w-full sm:w-auto">
        <a
          href="#ventures"
          className="px-7 py-3 rounded-full bg-gradient-to-br from-gold to-gold-dark text-white text-sm font-medium hover:shadow-[0_8px_24px_rgba(201,147,94,0.25)] hover:-translate-y-0.5 transition-all"
        >
          Explore Ventures
        </a>
        <a
          href="#contact"
          className="px-7 py-3 rounded-full border border-gold/25 text-gold text-sm font-medium hover:bg-gold/[0.08] transition-all"
        >
          Get in Touch
        </a>
      </div>

      {/* Proof line: regulatory milestones that are verifiable on the cards below */}
      <ul
        aria-label="Regulatory milestones"
        className="hero-fade mt-14 flex flex-wrap justify-center gap-x-7 gap-y-3 max-w-[760px]"
      >
        {PROOF_POINTS.map((point) => (
          <li key={point} className="flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#9a9a9a]">
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}
