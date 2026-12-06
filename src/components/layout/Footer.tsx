import { Linkedin, Instagram } from 'lucide-react';

const linkClass = '-my-3 inline-flex min-h-11 items-center text-[14px] text-mist transition-colors hover:text-gold-light';
const iconClass = '-m-[13px] inline-flex h-11 w-11 items-center justify-center text-mist transition-colors hover:text-gold-light';

export default function Footer() {
  return (
    <footer className="bg-dark-primary">
      <div className="shell">
        <div className="flex flex-col gap-8 border-t border-hairline py-10 max-md:items-center max-md:text-center md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-[14px] text-paper">&copy; {new Date().getFullYear()} Aprikos Venture AS</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ash">
              Org. no. 926 056 743 MVA
              <br className="sm:hidden" />
              <span className="hidden sm:inline"> · </span>
              Karvesvingen 5, 0579 Oslo, Norway
            </p>
          </div>
          <nav aria-label="Footer" className="flex items-center gap-7">
            <a href="/privacy" className={linkClass}>
              Privacy
            </a>
            <a href="/styret" className={linkClass}>
              Styreportal
            </a>
            <a
              href="https://www.linkedin.com/company/aprikos-venture/"
              target="_blank"
              rel="noopener noreferrer"
              className={iconClass}
            >
              <span className="sr-only">LinkedIn</span>
              <Linkedin className="h-[18px] w-[18px]" />
            </a>
            <a
              href="https://www.instagram.com/aprikosventure/"
              target="_blank"
              rel="noopener noreferrer"
              className={iconClass}
            >
              <span className="sr-only">Instagram</span>
              <Instagram className="h-[18px] w-[18px]" />
            </a>
          </nav>
        </div>
        <p className="max-w-[120ch] pb-12 text-[12px] leading-[1.7] text-ash max-md:text-center">
          Information on this website is general information about Aprikos Venture and its portfolio companies. It is not
          investment advice and does not constitute an offer to sell, or a solicitation of an offer to buy, any securities,
          crypto-assets or other financial instruments. Crypto-assets carry a high risk of loss. Tokenized instruments
          referred to on this site are available to professional investors only, where permitted by applicable law.
        </p>
      </div>
    </footer>
  );
}
