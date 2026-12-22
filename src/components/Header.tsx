import { useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';
import { PageView } from '../data/worlds';

interface HeaderProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
  onSurprise: () => void;
}

const NAV_ITEMS: { id: PageView; label: string }[] = [
  { id: 'home', label: 'Herbarium' },
  { id: 'worlds', label: 'Emotional Worlds' },
  { id: 'archive', label: 'Letters & Shayari' },
  { id: 'mailbox', label: 'Mailbox' },
];

export function Header({ currentPage, onNavigate, onSurprise }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (page: PageView) => {
    onNavigate(page);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b border-light-outline-variant/60 bg-light-surface-container-low/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-headline text-[22px] font-semibold tracking-wide text-light-on-surface hover:text-light-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
        >
          Silent Letters
        </button>

        {/* Zone 2: Clean Typography Nav Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentPage === item.id ||
              (item.id === 'worlds' && currentPage === 'sanctuary');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-bold tracking-[0.02em] transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded ${
                  isActive
                    ? 'text-light-secondary underline underline-offset-8 decoration-2'
                    : 'text-light-on-surface hover:text-light-secondary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onSurprise}
            className="inline-flex items-center justify-center gap-2 px-4 md:px-5 py-2 rounded-full bg-light-secondary text-light-on-secondary text-xs font-bold tracking-[0.03em] hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Surprise Shayari</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-light-outline-variant/50 bg-light-surface-container-low px-4 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentPage === item.id ||
              (item.id === 'worlds' && currentPage === 'sanctuary');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-light-surface-container-high text-light-secondary'
                    : 'text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
