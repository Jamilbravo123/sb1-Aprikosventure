import { useNavigate, useLocation } from 'react-router-dom';

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  active?: boolean;
}

export default function NavLink({ href, children, active = false }: NavLinkProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    const doScroll = () => {
      const targetId = href.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    };

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(doScroll, 100);
    } else {
      doScroll();
    }
  };

  return (
    <a
      href={href}
      onClick={scrollToSection}
      aria-current={active ? 'location' : undefined}
      className={`group relative px-1 py-2 text-[14px] font-medium transition-colors hover:text-paper ${
        active ? 'text-paper' : 'text-mist'
      }`}
    >
      {children}
      <span
        aria-hidden="true"
        className={`absolute inset-x-1 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100 ${
          active ? 'scale-x-100' : 'scale-x-0'
        }`}
      />
    </a>
  );
}
