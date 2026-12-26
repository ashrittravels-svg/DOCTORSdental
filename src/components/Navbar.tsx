import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Booking', href: '#booking' },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-[#D8E4F5]'
          : 'bg-white border-[#E7EEF8]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#0F1D36] whitespace-nowrap shrink-0"
          >
            Clearview Dental
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#465873]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#2373F4] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#2373F4] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookClick}
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#2373F4] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#185ED1] whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
            >
              Book Visit
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex md:hidden items-center justify-center rounded-lg p-2.5 text-[#0F1D36] hover:bg-[#ECF3FC] min-h-[44px] min-w-[44px]"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[#D8E4F5] bg-white px-4 pb-5 pt-3">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-[#0F1D36] hover:bg-[#F5F9FF] hover:text-[#2373F4]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onBookClick();
            }}
            className="mt-3 w-full rounded-lg bg-[#2373F4] px-4 py-3 text-sm font-semibold text-white hover:bg-[#185ED1] min-h-[44px]"
          >
            Book Visit
          </button>
        </div>
      )}
    </header>
  );
}
