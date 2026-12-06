import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '../../../lib/gsap';
import { portfolioCategories, getVenturesForCategory } from '../../../data/portfolio-categories';
import type { CategoryConfig } from '../../../data/portfolio-categories';
import CodeEntropyStrip from './CodeEntropyStrip';
import type { Venture } from '../../../types/dashboard';
import { statusLabels } from '../../../types/dashboard';
import { ExternalLink, ChevronDown } from 'lucide-react';

// Logos are shown in one shared light tone and reveal their brand colours on hover.
// Heights are tuned per logo so wordmarks and square marks carry the same visual weight.
const logoHeight: Record<string, string> = {
  'venturetoken': 'h-12',
  'nayapaisa': 'h-6',
  'shippingx': 'h-8',
  'mashwara-med': 'h-11',
  'aprikos-medical': 'h-8',
  'mashwara-ai': 'h-10',
  'pharmesa': 'h-12',
  'tomerik': 'h-9',
  'kinetic-energy': 'h-8',
};

const MONO_LOGO =
  '[filter:brightness(0)_invert(0.92)_sepia(0.12)] opacity-80 group-hover:[filter:none] group-hover:opacity-100 transition-[filter,opacity] duration-300';

function statusFor(venture: Venture): { label: string; live: boolean } {
  if (venture.launchDate) return { label: `Launching ${venture.launchDate}`, live: false };
  const label = venture.statusText || statusLabels[venture.status];
  return { label, live: venture.status === 'live' && !label.toLowerCase().includes('beta') };
}

function VentureCard({ venture, compact = false }: { venture: Venture; compact?: boolean }) {
  const websiteLink = venture.links?.find((l) => l.type === 'website');
  const status = statusFor(venture);
  const proof = venture.proof || venture.flavor;

  const open = () => {
    if (websiteLink) window.open(websiteLink.url, '_blank', 'noopener,noreferrer');
  };

  const interactive = websiteLink
    ? {
        role: 'link' as const,
        tabIndex: 0,
        'aria-label': `${venture.name} — visit website`,
        onClick: open,
        onKeyDown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } },
      }
    : {};

  return (
    <div
      {...interactive}
      className={`venture-card group flex flex-col flex-shrink-0 py-5 px-6 xl:px-5 rounded-xl transition-colors ${
        websiteLink ? 'cursor-pointer hover:bg-white/[0.03]' : ''
      } ${compact ? 'w-full max-w-[340px]' : 'w-full sm:w-[280px] lg:w-[calc((100%-2rem)/3)] xl:w-[calc((100%-3rem)/4)]'}`}
    >
      {/* Logo */}
      <div className="relative h-16 mb-4 flex items-center">
        {venture.logo && (
          <img
            src={venture.logo}
            alt={`${venture.name} logo`}
            className={`w-auto max-w-[180px] object-contain ${logoHeight[venture.id] ?? 'h-10'} ${MONO_LOGO}`}
          />
        )}
        {venture.scriptTagline && (
          <span
            aria-hidden="true"
            className="font-script pointer-events-none absolute left-14 -bottom-3 text-[20px] leading-none text-gold-light/80 whitespace-nowrap"
            style={{ transform: 'rotate(-6deg)', transformOrigin: 'left center' }}
          >
            {venture.scriptTagline}
          </span>
        )}
      </div>

      {/* Markets — text codes, not emoji flags (Windows renders those as letters) */}
      <span className="mb-1 h-4 text-[10px] font-medium uppercase tracking-[0.16em] text-[#7d7d7d] whitespace-nowrap">
        {venture.regions}
      </span>

      {/* Name */}
      <div className="flex items-center gap-2 mb-1">
        <span className="text-[16px] font-semibold text-white group-hover:text-gold-light transition-colors">
          {venture.name}
        </span>
        {websiteLink && (
          <ExternalLink aria-hidden="true" className="w-3 h-3 text-[#444] group-hover:text-gold transition-colors" />
        )}
      </div>

      {/* Tagline */}
      <p className="text-[13px] text-[#a3a3a3] leading-relaxed">{venture.tagline}</p>

      {/* Status, proof point and JV partner — one bottom block with a fixed minimum height,
          so the status chips line up across a row */}
      <div className="mt-auto pt-5 lg:min-h-[122px] flex flex-col items-start gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#cfcfcf]">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              status.live ? 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.55)]' : 'bg-gold'
            }`}
          />
          {status.label}
        </span>
        {proof && <span className="text-[12px] leading-snug text-gold-light/80">{proof}</span>}

        {/* JV partner — deliberately discreet */}
        {venture.jvPartner && (
          <a
            href={venture.jvPartner.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 text-[10px] text-[#666] hover:text-gold-light transition-colors group/jv"
          >
            <span className="uppercase tracking-[0.08em] text-[#5e5e5e]">JV with</span>
            {venture.jvPartner.logo ? (
              <img
                src={venture.jvPartner.logo}
                alt={venture.jvPartner.name}
                className="h-2.5 w-auto object-contain opacity-50 group-hover/jv:opacity-90 transition-opacity"
              />
            ) : (
              <span className="font-semibold text-gold/60 group-hover/jv:text-gold-light">{venture.jvPartner.name}</span>
            )}
            <ExternalLink aria-hidden="true" className="w-2 h-2 text-[#3a3a3a] group-hover/jv:text-gold transition-colors" />
          </a>
        )}
      </div>
    </div>
  );
}

function CategoryLabel({ config }: { config: CategoryConfig }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-lg text-gold" aria-hidden="true">{config.icon}</span>
      <h3 className="font-display text-xl font-bold text-white">{config.title}</h3>
    </div>
  );
}

// Desktop: label column + copper rule + cards. `compact` = half-width block (paired with another category).
function DesktopCategory({ config, ventures, compact = false }: { config: CategoryConfig; ventures: Venture[]; compact?: boolean }) {
  const rowRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!rowRef.current) return;
    const label = rowRef.current.querySelector('.cat-label');
    const cards = rowRef.current.querySelectorAll('.venture-card');
    gsap.set(label, { x: -15, opacity: 0 });
    gsap.set(cards, { x: 20, opacity: 0 });
    ScrollTrigger.create({
      trigger: rowRef.current,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        const tl = gsap.timeline();
        if (label) tl.to(label, { x: 0, opacity: 1, duration: 1, ease: 'power2.out', clearProps: 'transform,opacity' });
        if (cards.length) {
          tl.to(cards, { x: 0, opacity: 1, duration: 0.9, stagger: 0.18, ease: 'power2.out', clearProps: 'transform,opacity' }, '-=0.6');
        }
      },
    });
  }, { scope: rowRef });

  return (
    <div ref={rowRef} className="flex flex-row">
      <div className={`cat-label flex-shrink-0 pr-4 self-center w-[170px]`}>
        <CategoryLabel config={config} />
      </div>
      <div className="flex-1 flex flex-wrap items-stretch gap-x-4 gap-y-2 ml-6 pl-6 border-l-2 border-gold/30 shadow-[inset_2px_0_12px_rgba(201,147,94,0.08)]">
        {ventures.map((v) => (
          <VentureCard key={v.id} venture={v} compact={compact} />
        ))}
      </div>
    </div>
  );
}

function MobileCategory({ config, ventures, index }: { config: CategoryConfig; ventures: Venture[]; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const contentRef = useRef<HTMLDivElement>(null);
  const panelId = `portfolio-panel-${config.id}`;

  const toggle = () => {
    const el = contentRef.current;
    if (!el) return;
    if (!open) {
      setOpen(true);
      el.style.height = 'auto';
      const h = el.offsetHeight;
      el.style.height = '0px';
      gsap.to(el, { height: h, opacity: 1, duration: 0.4, ease: 'power2.out', onComplete: () => { el.style.height = 'auto'; } });
    } else {
      gsap.to(el, { height: 0, opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: () => setOpen(false) });
    }
  };

  return (
    <div className="py-6">
      <button
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="w-full flex items-center justify-between py-3 px-4 rounded-lg border border-white/[0.06] hover:border-gold/20 hover:bg-white/[0.02] transition-all"
      >
        <CategoryLabel config={config} />
        <ChevronDown className={`w-5 h-5 text-gold/80 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div id={panelId} ref={contentRef} className="overflow-hidden" style={index === 0 ? undefined : { height: 0, opacity: 0 }}>
        <div className="space-y-1 pt-3">
          {ventures.map((v) => (
            <VentureCard key={v.id} venture={v} />
          ))}
        </div>
      </div>
    </div>
  );
}

function CopperRule() {
  return (
    <div className="relative h-px mx-8" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(201,147,94,0.2) 20%, rgba(201,147,94,0.35) 50%, rgba(201,147,94,0.2) 80%, transparent 100%)' }}
      />
    </div>
  );
}

type Category = { config: CategoryConfig; ventures: Venture[] };

// Two neighbouring categories with a single venture each share one desktop row,
// so a lone card never sits in an otherwise empty full-width row.
function groupForDesktop(categories: Category[]): Category[][] {
  const groups: Category[][] = [];
  for (let i = 0; i < categories.length; i++) {
    const cur = categories[i];
    const next = categories[i + 1];
    if (next && cur.ventures.length <= 1 && next.ventures.length <= 1) {
      groups.push([cur, next]);
      i++;
    } else {
      groups.push([cur]);
    }
  }
  return groups;
}

export default function PortfolioSplit() {
  const categories: Category[] = portfolioCategories.map((cat) => ({
    config: cat,
    ventures: getVenturesForCategory(cat.id) as Venture[],
  }));
  const desktopGroups = groupForDesktop(categories);

  return (
    <div>
      {/* Desktop */}
      <div className="hidden lg:block">
        {desktopGroups.map((group, i) => (
          <div key={group.map((c) => c.config.id).join('+')}>
            <div className={`py-10 ${group.length > 1 ? 'grid grid-cols-2 gap-10' : ''}`}>
              {group.map((cat) => (
                <DesktopCategory key={cat.config.id} config={cat.config} ventures={cat.ventures} compact={group.length > 1} />
              ))}
            </div>
            {i < desktopGroups.length - 1 && <CopperRule />}
          </div>
        ))}
      </div>

      {/* Mobile / tablet */}
      <div className="lg:hidden">
        {categories.map((cat, i) => (
          <div key={cat.config.id}>
            <MobileCategory config={cat.config} ventures={cat.ventures} index={i} />
            {i < categories.length - 1 && <CopperRule />}
          </div>
        ))}
      </div>

      <CodeEntropyStrip />
    </div>
  );
}
