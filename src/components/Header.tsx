import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppView =
  | 'overview'
  | 'dictionary'
  | 'practice'
  | 'worksheets'
  | 'curriculum'
  | 'mock-tests'
  | 'studio';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'overview', label: 'Dashboard' },
  { id: 'curriculum', label: 'HSK & Courses' },
  { id: 'mock-tests', label: 'Mock Tests' },
  { id: 'studio', label: 'Studio' },
  { id: 'practice', label: 'Practice' },
  { id: 'dictionary', label: 'Dictionary' },
  { id: 'worksheets', label: 'Worksheets' },
];

export function Header({ activeView, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-Element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="font-editorial text-[20px] font-bold tracking-[-0.03em] text-[#0F172A] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#0F766E]"
        >
          Zixing
        </button>

        {/* Zone 2: Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex h-full items-center gap-4 lg:gap-7 text-sm font-medium"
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
                    ? 'font-semibold text-[#0F766E] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:rounded-full after:bg-[#0F766E]'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('practice')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#115E59]"
          >
            Start HSK Study
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0F172A] md:hidden cursor-pointer hover:bg-slate-50"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-left text-sm font-medium ${
                    active
                      ? 'bg-[#F0FDFA] font-semibold text-[#0F766E]'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="font-mono text-[11px] text-[#0F766E]">Active</span>}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('practice')}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white hover:bg-[#115E59]"
            >
              Start HSK Study
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
