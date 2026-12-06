import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface InvestorCtaProps {
  to?: string;
  label?: string;
  className?: string;
  onClick?: () => void;
}

// The one button on the site that gets its own motion: a light orbits the rim,
// and on hover the pill fills with copper while the arrow hands over to a new one.
export default function InvestorCta({
  to = '/register',
  label = 'Investor Pre-Registration',
  className = '',
  onClick,
}: InvestorCtaProps) {
  return (
    <Link to={to} onClick={onClick} className={`cta-investor ${className}`}>
      <span className="cta-investor__label">{label}</span>
      <span className="cta-investor__arrow" aria-hidden="true">
        <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
        <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
      </span>
    </Link>
  );
}
