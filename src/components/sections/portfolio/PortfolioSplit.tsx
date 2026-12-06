import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, reduceMotion } from '../../../lib/gsap';
import { portfolioCategories, getVenturesForCategory } from '../../../data/portfolio-categories';
import type { CategoryConfig } from '../../../data/portfolio-categories';
import CodeEntropyStrip from './CodeEntropyStrip';
import type { Venture } from '../../../types/dashboard';
import { statusLabels } from '../../../types/dashboard';
import { ArrowUpRight, ChevronDown } from 'lucide-react';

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

function VentureCard({ venture }: { venture: Venture }) {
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
      className={`venture-card group relative flex flex-col border-b border-l lg:min-h-[292px] border-hairline p-6 transition-colors duration-300 max-lg:items-center max-lg:text-center sm:p-7 xl:p-8 ${
        websiteLink ? 'cursor-pointer hover:bg-white/[0.035]' : ''
      }`}
    >
      {websiteLink && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-gold-light to-gold transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
        />
      )}

      {/* Logo */}
      <div className="relative flex h-14 items-center">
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
            className="font-script pointer-events-none absolute left-14 -bottom-4 whitespace-nowrap text-[20px] leading-none text-gold-light/80"
            style={{ transform: 'rotate(-6deg)', transformOrigin: 'left center' }}
          >
            {venture.scriptTagline}
          </span>
        )}
      </div>

      {/* Name and tagline */}
      <div className="mt-8">
        <div className="flex items-center gap-2 max-lg:relative max-lg:mx-auto max-lg:w-fit">
          <span className="text-[18px] font-semibold text-paper transition-colors group-hover:text-gold-light">
            {venture.name}
          </span>
          {websiteLink && (
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 text-ash transition-all max-lg:absolute max-lg:left-full max-lg:ml-2 duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-light"
            />
          )}
        </div>
        <p className="mt-2 max-w-[34ch] text-[14.5px] leading-[1.55] text-mist max-lg:text-balance">{venture.tagline}</p>
      </div>

      {/* Status and markets on one line, then proof point and JV partner. The block has a fixed
          minimum height and sits at the bottom, so status lines up across a row. */}
      <div className="mt-auto flex flex-col items-start gap-2.5 pt-8 max-lg:items-center lg:min-h-[128px]">
        <div className="flex w-full items-center justify-between gap-4 max-lg:justify-center">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-paper">
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                status.live ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]' : 'bg-gold'
              }`}
            />
            {status.label}
          </span>
          {/* Markets — text codes, not emoji flags (Windows renders those as letters) */}
          {venture.regions && (
            <span className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.14em] text-ash">
              {venture.regions}
            </span>
          )}
        </div>
        {proof && <span className="text-[13.5px] leading-snug text-gold-light">{proof}</span>}

        {/* JV partner — deliberately discreet */}
        {venture.jvPartner && (
          <a
            href={venture.jvPartner.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            className="group/jv inline-flex items-center gap-2 text-[12px] text-ash transition-colors hover:text-gold-light"
          >
            <span>JV with</span>
            {venture.jvPartner.logo ? (
              <img
                src={venture.jvPartner.logo}
                alt={venture.jvPartner.name}
                className="h-3 w-auto object-contain opacity-60 transition-opacity group-hover/jv:opacity-100"
              />
            ) : (
              <span className="font-semibold text-gold/80 group-hover/jv:text-gold-light">{venture.jvPartner.name}</span>
            )}
          </a>
        )}
      </div>
    </div>
  );
}

function companyCount(n: number) {
  return `${n} ${n === 1 ? 'company' : 'companies'}`;
}

function CategoryHeading({ config, count }: { config: CategoryConfig; count: number }) {
  return (
    <div className="flex flex-1 items-baseline justify-between gap-6 max-lg:flex-col max-lg:items-center max-lg:gap-2.5">
      <h3 className="font-display text-[26px] font-semibold leading-none text-paper sm:text-[28px]">{config.title}</h3>
      {count > 1 && <span className="text-[13px] tabular-nums text-ash">{companyCount(count)}</span>}
    </div>
  );
}

// Ledger grid: hairlines between cells, none on the outer left edge or under the last row.
function CardGrid({ ventures, columns, closed = true }: { ventures: Venture[]; columns: string; closed?: boolean }) {
  return (
    <div className={`flex-1 overflow-hidden border-t border-hairline ${closed ? 'border-b' : ''}`}>
      <div className={`-mb-px -ml-px grid h-[calc(100%+1px)] ${columns}`}>
        {ventures.map((v) => (
          <VentureCard key={v.id} venture={v} />
        ))}
      </div>
    </div>
  );
}

const desktopColumns: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-2 xl:grid-cols-4',
};

function DesktopCategory({ config, ventures }: { config: CategoryConfig; ventures: Venture[] }) {
  const rowRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!rowRef.current || reduceMotion) return;
    const cards = rowRef.current.querySelectorAll('.venture-card > *');
    gsap.set(cards, { y: 14, opacity: 0 });
    ScrollTrigger.create({
      trigger: rowRef.current,
      start: 'top 82%',
      once: true,
      onEnter: () => {
        gsap.to(cards, { y: 0, opacity: 1, duration: 0.7, stagger: 0.035, ease: 'power2.out', clearProps: 'transform,opacity' });
      },
    });
  }, { scope: rowRef });

  return (
    <div ref={rowRef} className="flex h-full flex-col">
      <div className="flex pb-5">
        <CategoryHeading config={config} count={ventures.length} />
      </div>
      <CardGrid ventures={ventures} columns={desktopColumns[Math.min(ventures.length, 4)]} />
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
      gsap.to(el, { height: h, opacity: 1, duration: reduceMotion ? 0 : 0.4, ease: 'power2.out', onComplete: () => { el.style.height = 'auto'; } });
    } else {
      gsap.to(el, { height: 0, opacity: 0, duration: reduceMotion ? 0 : 0.3, ease: 'power2.in', onComplete: () => setOpen(false) });
    }
  };

  return (
    <div className="border-t border-hairline">
      <button
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="relative flex w-full items-center px-8 py-6 text-center"
      >
        <CategoryHeading config={config} count={ventures.length} />
        <ChevronDown className={`absolute right-0 top-1/2 -mt-2.5 h-5 w-5 text-gold transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div id={panelId} ref={contentRef} className="overflow-hidden" style={index === 0 ? undefined : { height: 0, opacity: 0 }}>
        {/* No bottom rule here: the next category's top rule closes the grid */}
        <CardGrid
          ventures={ventures}
          columns="grid-cols-1 sm:grid-cols-2 sm:[&>:last-child:nth-child(odd)]:col-span-2"
          closed={false}
        />
      </div>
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
      <div className="hidden space-y-16 lg:block">
        {desktopGroups.map((group) => (
          <div key={group.map((c) => c.config.id).join('+')} className={group.length > 1 ? 'grid grid-cols-2 gap-10' : ''}>
            {group.map((cat) => (
              <DesktopCategory key={cat.config.id} config={cat.config} ventures={cat.ventures} />
            ))}
          </div>
        ))}
      </div>

      {/* Mobile / tablet */}
      <div className="border-b border-hairline lg:hidden">
        {categories.map((cat, i) => (
          <MobileCategory key={cat.config.id} config={cat.config} ventures={cat.ventures} index={i} />
        ))}
      </div>

      <CodeEntropyStrip />
    </div>
  );
}
