import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reduceMotion } from '../../../lib/gsap';
import SectionHeader from '../../common/SectionHeader';
import { modelSteps } from './venture-model.data';
import TimelineStep from './TimelineStep';

export default function VentureModel() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current || !lineRef.current || reduceMotion) return;

    // The copper line draws across the three steps as the section scrolls in
    gsap.fromTo(lineRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: lineRef.current,
          start: 'top 85%',
          end: 'top 45%',
          scrub: true,
        },
      },
    );

    gsap.from(sectionRef.current.querySelectorAll('.timeline-dot'), {
      scale: 0,
      duration: 0.5,
      stagger: 0.2,
      ease: 'back.out(2)',
      scrollTrigger: {
        trigger: lineRef.current,
        start: 'top 75%',
      },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="section bg-dark-primary">
      <div className="shell">
        <SectionHeader
          label="How We Work"
          title="One Playbook, Every Venture"
          lede="We co-found, get licensed and operate alongside each company until it can scale on its own."
          className="mb-14 lg:mb-20"
        />

        <div className="relative">
          <div className="absolute inset-x-0 top-0 hidden h-px bg-hairline md:block" aria-hidden="true" />
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute inset-x-0 top-0 hidden h-px origin-left bg-gradient-to-r from-gold-light via-gold to-gold/30 md:block"
          />
          <ol className="grid md:grid-cols-3 md:gap-x-10">
            {modelSteps.map((step) => (
              <TimelineStep key={step.number} step={step} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
