import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import HeroBackground from '../sections/hero/HeroBackground';
import InvestorCta from '../layout/InvestorCta';
import { useAuth } from '../../contexts/AuthContext';
import logo from '../../assets/images/aprikos-venture-logo.svg';
import { DECK_ACCESS_OPEN } from '../../constants/deck';

const STATS = [
  { n: '9', l: 'Ventures' },
  { n: '3', l: 'Countries' },
  { n: '4', l: 'Verticals' },
  { n: '5+', l: 'Years Building' },
];

export default function RegisterLanding() {
  const { signIn } = useAuth();
  const [showSignIn, setShowSignIn] = useState(false);
  const [signInEmail, setSignInEmail] = useState('');
  const [signInSent, setSignInSent] = useState(false);
  const [signInError, setSignInError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setSignInError(null);
    const { error } = await signIn(signInEmail);
    setSending(false);
    if (error) {
      console.error('Supabase OTP error:', error.message, error);
      setSignInError(`Could not send sign-in link: ${error.message}`);
    } else {
      setSignInSent(true);
    }
  };

  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-dark-primary font-body text-paper">
      <HeroBackground />

      <div className="relative z-10 flex min-h-[100svh] flex-col">
        <header className="shell flex h-20 items-center justify-between sm:h-24">
          <Link to="/" aria-label="Aprikos Venture home" className="transition-opacity hover:opacity-90">
            <img src={logo} alt="Aprikos Venture" className="h-20 w-auto brightness-0 invert sm:h-24" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-mist transition-colors hover:text-paper"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to site
          </Link>
        </header>

        <main className="shell flex flex-1 items-center py-12 lg:py-16">
          <div className="grid w-full gap-y-14 lg:grid-cols-12 lg:items-end lg:gap-x-10">
            <div className="max-lg:text-center lg:col-span-7">
              <p className="eyebrow">Investor Pre-Registration</p>

              <h1
                className="mt-7 font-display font-semibold text-paper max-lg:text-balance"
                style={{ fontSize: 'clamp(2.5rem, 1rem + 4.6vw, 4.75rem)', lineHeight: 1.02, letterSpacing: '-0.02em' }}
              >
                Early access to a <em className="whitespace-nowrap text-gold">cross-border</em> venture platform
              </h1>

              <p className="mt-7 max-w-[50ch] text-[18px] leading-[1.65] text-mist max-lg:mx-auto max-lg:text-balance">
                A Norway-based venture builder developing technology-driven companies
                across digital assets, healthcare, and AI.{' '}
                {DECK_ACCESS_OPEN
                  ? 'Pre-register for access to our investor deck and updates.'
                  : 'Register your interest and we will reach out personally with our investor materials.'}
              </p>

              <div className="mt-10">
                <InvestorCta
                  to="/register/wizard"
                  label="Pre-Register Now"
                  className="cta-investor--xl cta-investor--solid"
                />
              </div>

              {/* Sign in link — skjult mens decken er stengt */}
              {DECK_ACCESS_OPEN && (
                <div className="mt-6 text-[14px]">
                  {!showSignIn ? (
                    <button className="text-ash transition-colors hover:text-paper" onClick={() => setShowSignIn(true)}>
                      Already registered?{' '}
                      <span className="text-gold underline underline-offset-2">Sign in with magic link</span>
                    </button>
                  ) : signInSent ? (
                    <p role="status" className="text-gold-light">
                      Check your inbox at <strong>{signInEmail}</strong>
                    </p>
                  ) : (
                    <form onSubmit={handleSignIn} className="flex max-w-[460px] flex-col gap-3 max-lg:mx-auto sm:flex-row">
                      <label htmlFor="sign-in-email" className="sr-only">
                        Your email address
                      </label>
                      <input
                        id="sign-in-email"
                        type="email"
                        autoComplete="email"
                        className="block w-full rounded-md border border-white/[0.12] bg-white/[0.035] px-4 py-3 text-[16px] text-paper transition-colors placeholder:text-ash hover:border-white/25 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                        placeholder="Your email address"
                        value={signInEmail}
                        onChange={(e) => setSignInEmail(e.target.value)}
                        required
                      />
                      <button className="btn-primary disabled:opacity-50" disabled={sending}>
                        {sending ? 'Sending...' : 'Send Link'}
                      </button>
                    </form>
                  )}
                  {signInError && (
                    <p role="alert" className="mt-3 text-[14px] text-red-300">
                      {signInError}
                    </p>
                  )}
                </div>
              )}
            </div>

            <dl className="grid grid-cols-2 gap-x-8 lg:col-span-4 lg:col-start-9 lg:block">
              {STATS.map((s) => (
                <div
                  key={s.l}
                  className="flex flex-col gap-2 border-t border-hairline py-5 max-lg:items-center lg:flex-row lg:items-baseline lg:justify-between lg:gap-6 lg:border-b lg:border-t-0 lg:py-5 lg:first:pt-0"
                >
                  <dt className="order-2 text-[14px] text-mist">{s.l}</dt>
                  <dd className="order-1 font-display text-[44px] font-medium leading-none lining-nums tabular-nums text-gold-light lg:text-[56px]">
                    {s.n}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </main>

        <footer className="shell">
          <div className="border-t border-hairline" />
          <p className="max-w-[90ch] py-6 text-[12.5px] leading-[1.7] text-ash max-lg:mx-auto max-lg:text-balance max-lg:text-center">
            This opportunity is directed at professional and qualified investors only.
            Minimum commitment €100,000. This is not a public offering and does not
            constitute investment advice or a solicitation to invest.
          </p>
        </footer>
      </div>
    </div>
  );
}
