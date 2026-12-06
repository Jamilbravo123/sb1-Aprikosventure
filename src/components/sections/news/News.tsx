import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, reduceMotion } from '../../../lib/gsap';
import { ArrowUpRight } from 'lucide-react';
import { useNews } from '../../../hooks/useNews';
import SectionHeader from '../../common/SectionHeader';
import NewsSkeleton from './NewsSkeleton';
import type { NewsItem } from '../../../types/news';

// Map news titles to venture names for the feed
const ventureFromTitle: Record<string, string> = {
  ShippingX: 'ShippingX',
  'Mashwara MED': 'Mashwara MED',
  Mashwara: 'Mashwara AI',
  TomErik: 'TomErik',
  NBX: 'Nayapaisa',
  Kinetic: 'Kinetic',
  Venturetoken: 'Venturetoken',
  Pharmesa: 'Pharmesa',
  'Aprikos Venture': 'Aprikos Venture',
};

function getVentureName(title: string): string | null {
  for (const [key, name] of Object.entries(ventureFromTitle)) {
    if (title.includes(key)) return name;
  }
  return null;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function SourceLink({ url }: { url?: string }) {
  if (!url || !url.includes('newsweb')) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="-my-3 inline-flex min-h-11 items-center gap-1.5 text-[13.5px] font-medium text-gold transition-colors hover:text-gold-light"
    >
      Source <ArrowUpRight className="h-3.5 w-3.5" />
    </a>
  );
}

// Venture and date, stacked — the left-hand column of the feed
function Meta({ item, className = '' }: { item: NewsItem; className?: string }) {
  const venture = getVentureName(item.title);
  return (
    <div className={className}>
      {venture && <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gold">{venture}</p>}
      <time dateTime={item.published_at} className="mt-1.5 block text-[13.5px] tabular-nums text-ash">
        {formatDate(item.published_at)}
      </time>
    </div>
  );
}

function FeaturedCard({ item }: { item: NewsItem }) {
  return (
    <article className="news-card grid gap-x-10 gap-y-5 max-lg:text-center lg:grid-cols-12">
      <Meta item={item} className="lg:col-span-3" />
      <div className={item.image_url ? 'lg:col-span-5' : 'lg:col-span-9'}>
        <h3
          className="max-w-[22ch] font-display max-lg:mx-auto max-lg:text-balance font-semibold text-paper"
          style={{ fontSize: 'clamp(1.7rem, 1.2rem + 1.9vw, 2.6rem)', lineHeight: 1.12, letterSpacing: '-0.012em' }}
        >
          {item.title}
        </h3>
        <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.7] text-mist max-lg:mx-auto max-lg:text-balance">{item.summary}</p>
        <div className="mt-5">
          <SourceLink url={item.url} />
        </div>
      </div>
      {item.image_url && (
        <div className="aspect-[4/3] overflow-hidden rounded-md border border-hairline lg:col-span-4">
          <img src={item.image_url} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
        </div>
      )}
    </article>
  );
}

function SecondaryCard({ item }: { item: NewsItem }) {
  return (
    <article className="news-card group max-lg:text-center">
      {item.image_url && (
        <div className="mb-6 aspect-[16/9] overflow-hidden rounded-md border border-hairline bg-white/[0.03]">
          <img
            src={item.image_url}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        </div>
      )}
      <Meta item={item} />
      <h3 className="mt-4 max-w-[30ch] max-lg:mx-auto max-lg:text-balance text-[20px] font-semibold leading-snug text-paper sm:text-[22px]">{item.title}</h3>
      <p className="mt-3 hidden max-w-[56ch] max-lg:mx-auto max-lg:text-balance text-[15.5px] leading-[1.65] text-mist sm:block">{item.summary}</p>
      <div className="mt-4">
        <SourceLink url={item.url} />
      </div>
    </article>
  );
}

function CompactItem({ item }: { item: NewsItem }) {
  return (
    <article className="news-card grid gap-x-10 gap-y-3 border-t border-hairline py-7 max-lg:text-center lg:grid-cols-12">
      <Meta item={item} className="lg:col-span-3" />
      <div className="lg:col-span-9">
        <h3 className="text-[17px] font-semibold leading-snug text-paper max-lg:text-balance sm:text-[18px]">{item.title}</h3>
        <p className="mt-2 hidden max-w-[78ch] max-lg:mx-auto max-lg:text-balance text-[15px] leading-[1.65] text-mist sm:block">{item.summary}</p>
        <div className="mt-3 empty:hidden">
          <SourceLink url={item.url} />
        </div>
      </div>
    </article>
  );
}

export default function News() {
  const { news, loading, error } = useNews(6);
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current || loading || reduceMotion) return;

    const cards = sectionRef.current.querySelectorAll('.news-card');
    gsap.set(cards, { y: 16, opacity: 0 });

    ScrollTrigger.batch(cards, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      },
    });
  }, { scope: sectionRef, dependencies: [loading] });

  if (error) return null;

  const featured = news[0];
  const secondary = news.slice(1, 3);
  const compact = news.slice(3);

  return (
    <section id="news" className="section bg-dark-primary">
      <div className="shell">
        <SectionHeader
          label="Updates"
          title="News & Milestones"
          lede="Licenses, launches and partnerships across the portfolio."
          className="mb-14 lg:mb-20"
        />
        {loading ? (
          <NewsSkeleton />
        ) : news.length > 0 ? (
          <div ref={sectionRef}>
            {featured && <FeaturedCard item={featured} />}

            {secondary.length > 0 && (
              <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-14 border-t border-hairline pt-14 md:grid-cols-2 lg:mt-16 lg:pt-16">
                {secondary.map((item) => (
                  <SecondaryCard key={item.id} item={item} />
                ))}
              </div>
            )}

            {compact.length > 0 && (
              <div className="mt-14 border-b border-hairline lg:mt-16">
                {compact.map((item) => (
                  <CompactItem key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}
