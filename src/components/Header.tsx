import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppView = 'overview' | 'dictionary' | 'practice' | 'worksheets' | 'curriculum';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'dictionary', label: 'Dictionary' },
  { id: 'practice', label: 'Practice' },
  { id: 'worksheets', label: 'Worksheets' },
  { id: 'curriculum', label: 'HSK & Courses' },
];

export function Header({ activeView, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#E2DFD7] bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="font-editorial text-xl font-semibold tracking-tight text-[#111110] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#C8281E] transition-colors"
        >
          Zixing
        </button>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'text-[#111110] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[#C8281E]'
                    : 'text-[#5C5B57] hover:text-[#111110]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('practice')}
            className="hidden sm:inline-flex items-center justify-center bg-[#111110] px-4 py-2 text-xs font-medium tracking-wide text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#C8281E]"
          >
            Start Practice
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#E2DFD7] text-[#111110] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E2DFD7] bg-[#FAF9F6] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#E2DFD7]">
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex min-h-[44px] items-center justify-between py-2 text-left text-sm font-medium ${
                    active ? 'text-[#C8281E]' : 'text-[#111110]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="font-mono text-xs">Active</span>}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
