import { useState, useEffect } from 'react';
import NavLink from './NavLink';
import InvestorCta from './InvestorCta';
import LogoLink from '../brand/LogoLink';
import { MobileMenu, MobileMenuButton } from './mobile';

const navLinks = [
  { href: '#ventures', label: 'Ventures' },
  { href: '#about', label: 'About' },
  { href: '#team', label: 'Team' },
  { href: '#news', label: 'News' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  // Mark the nav link for the section currently in the middle of the viewport
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        const current = sections.find((el) => visible.has(el.id));
        setActiveSection(current ? `#${current.id}` : null);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 z-50 transition-all duration-500 ${
        isScrolled || isMobileMenuOpen
          ? 'top-0 border-b border-hairline bg-[#0c0c0c]/70 backdrop-blur-xl backdrop-saturate-150'
          : 'top-9 border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="shell" aria-label="Global">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex lg:flex-1">
            <LogoLink className="py-2 brightness-0 invert" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:gap-x-9">
            {navLinks.map((link) => (
              <NavLink key={link.href} href={link.href} active={activeSection === link.href}>
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Investor CTA */}
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <InvestorCta />
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <MobileMenuButton
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </div>
        </div>
      </nav>

      {/* Mobile Menu — outside nav to avoid overflow issues */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        links={navLinks}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </header>
  );
}
