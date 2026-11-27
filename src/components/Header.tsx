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
    <header className="no-print sticky top-0 z-40 border-b border-[#E5E5E0] bg-white/95 backdrop-blur-xs">
      <div className="flex h-14 items-stretch justify-between gap-8">
        {/* Zone 1: Flush Brand Wordmark Cell */}
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="flex items-center border-r border-[#E5E5E0] px-6 font-editorial text-lg font-semibold tracking-[-0.03em] text-[#0B0B0A] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#D93025] lg:px-8"
        >
          Zixing
        </button>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex h-full items-center whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'text-[#0B0B0A] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:bg-[#D93025]'
                    : 'text-[#555550] hover:text-[#0B0B0A]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Flush Primary Action Cell */}
        <div className="flex items-stretch shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('practice')}
            className="hidden sm:inline-flex items-center justify-center border-l border-[#E5E5E0] bg-[#0B0B0A] px-6 text-xs font-semibold tracking-wide text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#D93025]"
          >
            Start Practice
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex w-14 items-center justify-center border-l border-[#E5E5E0] text-[#0B0B0A] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E5E5E0] bg-white md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#E5E5E0]">
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex min-h-[48px] items-center justify-between px-6 text-left text-sm font-medium ${
                    active ? 'bg-[#F7F7F5] text-[#D93025]' : 'text-[#0B0B0A]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="font-mono text-[11px]">Current</span>}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
