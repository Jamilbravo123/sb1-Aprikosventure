import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reduceMotion } from '../../../lib/gsap';
import SectionHeader from '../../common/SectionHeader';

const partners: { name: string; note: string; logo?: string; url?: string }[] = [
  { name: 'NBX', note: 'Nayapaisa · JV signed', logo: '/social/nbx-logo.svg', url: 'https://nbx.com' },
  { name: 'Pharma Nordic', note: 'JV partner · Pharmesa', logo: '/social/pharma-nordic-logo.png', url: 'https://pharmanordic.no' },
  { name: 'BMCP GmbH', note: 'BaFin-regulated · ShippingX' },
];

const stats = [
  { value: 9, label: 'Ventures' },
  { value: 4, label: 'Verticals' },
  { value: 5, label: 'Years Building', suffix: '+' },
];

export default function Thesis() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current || reduceMotion) return;

    // Counter animation
    const counters = sectionRef.current.querySelectorAll('.stat-num');
    counters.forEach((el) => {
      const target = parseInt(el.getAttribute('data-value') || '0', 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
        onUpdate: () => {
          (el as HTMLElement).textContent = Math.round(obj.val) + suffix;
        },
      });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id="about" className="section bg-dark-primary">
      <div className="shell">
        {/* The label is the section heading; the statement below carries the weight */}
        <SectionHeader label="Why Aprikos Venture" />

        <div className="mt-10 grid gap-y-14 lg:mt-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="max-lg:text-center lg:col-span-7">
            <p
              className="font-display text-paper max-lg:text-balance"
              style={{ fontSize: 'clamp(1.6rem, 1.05rem + 2vw, 2.6rem)', lineHeight: 1.2, letterSpacing: '-0.01em' }}
            >
              We focus on building companies where technology, capital, and emerging markets intersect.
            </p>
            <p className="mt-8 max-w-[54ch] text-[17px] leading-[1.7] text-mist max-lg:mx-auto max-lg:text-balance">
              From AI and digital health to blockchain infrastructure and new digital economies. Our cross-border model
              connects Nordic precision with South Asian scale.
            </p>
          </div>

          <dl className="max-lg:grid max-lg:grid-cols-3 max-lg:border-y max-lg:border-hairline max-lg:py-8 lg:col-span-4 lg:col-start-9">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex border-hairline max-lg:flex-col max-lg:items-center max-lg:gap-3 max-lg:border-l max-lg:first:border-l-0 lg:items-baseline lg:justify-between lg:gap-6 lg:border-b lg:py-6 lg:first:pt-0"
              >
                <dt className="order-2 text-[14px] text-mist max-lg:text-center max-sm:text-[13px]">{s.label}</dt>
                <dd
                  className="stat-num order-1 font-display text-[56px] font-medium leading-none lining-nums tabular-nums text-gold-light sm:text-[68px]"
                  data-value={s.value}
                  data-suffix={s.suffix || ''}
                >
                  {s.value}{s.suffix || ''}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-16 grid gap-y-8 lg:mt-24 lg:grid-cols-12 lg:gap-x-10">
          <p className="text-[14px] text-ash max-lg:text-center lg:col-span-3">Partners</p>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-3 lg:col-span-9">
            {partners.map((p) => {
              const body = (
                <>
                  {p.logo ? (
                    <img
                      src={p.logo}
                      alt={p.name}
                      className="h-6 w-auto object-contain opacity-80 transition-opacity group-hover:opacity-100"
                    />
                  ) : (
                    <span className="flex h-6 items-center text-[16px] font-semibold tracking-wide text-paper/80 transition-colors group-hover:text-paper">
                      {p.name}
                    </span>
                  )}
                  <span className="text-[13px] text-ash">{p.note}</span>
                </>
              );
              return (
                <li key={p.name}>
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="group flex flex-col items-start gap-3 max-lg:items-center max-lg:text-center">
                      {body}
                    </a>
                  ) : (
                    <div className="group flex flex-col items-start gap-3 max-lg:items-center max-lg:text-center">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
