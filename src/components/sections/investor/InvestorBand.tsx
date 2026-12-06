import InvestorCta from '../../layout/InvestorCta';
import { DECK_ACCESS_OPEN } from '../../../constants/deck';

// The investor ask, once, in the body of the page. Copy mirrors /register so the two never drift.
export default function InvestorBand() {
  return (
    <section aria-labelledby="investor-band-title" className="bg-dark-primary py-6 sm:py-10">
      <div className="shell">
        <div className="grain relative overflow-hidden rounded-xl border border-white/[0.1]">
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 55% 90% at 88% 50%, rgba(201,147,94,0.16) 0%, transparent 65%), radial-gradient(ellipse 50% 80% at 0% 100%, rgba(28,36,64,0.5) 0%, transparent 65%), #101011',
            }}
          />
          <div className="relative grid grid-cols-1 gap-x-10 gap-y-10 px-5 py-8 max-lg:text-center sm:p-12 lg:grid-cols-12 lg:items-center lg:p-16">
            <div className="lg:col-span-7">
              <p className="eyebrow">Investors</p>
              <h2 id="investor-band-title" className="display-title mt-6 text-balance">
                Early access to a <em className="whitespace-nowrap text-gold">cross-border</em> venture platform
              </h2>
              <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.65] text-mist max-lg:mx-auto max-lg:text-balance">
                {DECK_ACCESS_OPEN
                  ? 'Pre-register for access to our investor deck and updates.'
                  : 'Register your interest and we will reach out personally with our investor materials.'}
              </p>
            </div>
            <div className="flex flex-col items-center gap-5 lg:col-span-4 lg:col-start-9 lg:items-end lg:text-right">
              <InvestorCta className="cta-investor--xl" />
              <p className="max-w-[34ch] text-[13px] leading-relaxed text-ash max-lg:text-balance">
                For professional and qualified investors only. Minimum commitment €100,000.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
