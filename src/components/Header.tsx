import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { dispatchPetalBurst } from './PetalCanvas';

interface HeaderProps {
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', target: 'home' },
  { label: 'Vlogs & Reels', target: 'vlogs' },
  { label: 'About', target: 'about' },
  { label: 'Collaborate', target: 'collaborate' },
  { label: 'Connect', target: 'connect' },
];

export function Header({ activeSection, onNavigateSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    target: string
  ) => {
    event.preventDefault();
    const rect = event.currentTarget.getBoundingClientRect();
    dispatchPetalBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
    setMenuOpen(false);
    onNavigateSection(target);
  };

  return (
    <header className="sticky top-3 z-30 w-full px-4 sm:px-5 pt-2 max-w-[1120px] mx-auto">
      <nav
        aria-label="Primary navigation"
        className="glass-nav w-full rounded-full px-3.5 sm:px-5 py-2 flex items-center justify-between gap-4"
      >
        {/* Zone 1: Custom Binoti cherry-blossom brand logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="inline-flex items-center whitespace-nowrap shrink-0 btn-sakura px-1.5 py-0.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
          aria-label="Binoti Home"
        >
          <img
            src="/assets/binoti-logo.png"
            alt="Binoti"
            className="h-9 sm:h-10 w-auto object-contain select-none"
          />
        </a>

        {/* Zone 2: Desktop pill navigation links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.target;
            return (
              <li key={link.target}>
                <a
                  href={`#${link.target}`}
                  onClick={(e) => handleLinkClick(e, link.target)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-block whitespace-nowrap shrink-0 text-[13px] font-medium px-4 py-1.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B] ${
                    isActive
                      ? 'bg-[#C2185B] text-white font-semibold shadow-sm'
                      : 'nav-link-underline text-[#2E1F27] hover:text-[#C2185B]'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Zone 3: Mobile menu toggle */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-blossom-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FFF0F5] text-[#2E1F27] border border-[#E1BEC4] hover:bg-[#FFD9DF] btn-sakura focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Slide-Down Blossom Menu */}
      {menuOpen && (
        <div
          id="mobile-blossom-menu"
          className="md:hidden mt-2 sakura-glass p-3 reveal-section"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.target;
              return (
                <li key={link.target}>
                  <a
                    href={`#${link.target}`}
                    onClick={(e) => handleLinkClick(e, link.target)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block min-h-[44px] px-4 py-2.5 rounded-full text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#C2185B] text-white font-semibold'
                        : 'text-[#2E1F27] hover:bg-[#FFD9DF]'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
