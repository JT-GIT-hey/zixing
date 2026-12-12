import { useEffect, useState } from 'react';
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
  transparentAtTop?: boolean;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'overview', label: 'Home' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'mock-tests', label: 'Mock tests' },
  { id: 'studio', label: 'Studio' },
  { id: 'practice', label: 'Practice' },
  { id: 'dictionary', label: 'Dictionary' },
  { id: 'worksheets', label: 'Worksheets' },
];

export function Header({
  activeView,
  onNavigate,
  transparentAtTop = false,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelect = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isBorderless = transparentAtTop && !scrolled && !mobileOpen;

  return (
    <header
      className={`no-print sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-200 ${
        isBorderless
          ? 'border-b border-transparent bg-transparent'
          : 'border-b border-[#DCE0DD] bg-white/95 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Brand wordmark with noticeably stronger visual presence than nav links */}
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="flex items-baseline gap-2 font-editorial text-[23px] font-extrabold tracking-[-0.04em] text-[#101418] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#B83227]"
        >
          <span>Zixing</span>
          <span className="font-hanzi text-base font-semibold text-[#B83227]" aria-hidden="true">
            字行
          </span>
        </button>

        {/* Single-line sentence-case desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex h-full items-center gap-5 lg:gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex h-full items-center whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'font-semibold text-[#101418] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:bg-[#B83227]'
                    : 'text-[#4B5563] hover:text-[#101418]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Single primary navigation action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('practice')}
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#101418] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#B83227]"
          >
            Start studying
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#DCE0DD] bg-white text-[#101418] md:hidden cursor-pointer hover:border-[#101418]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#DCE0DD] bg-white px-4 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#ECEEEB]">
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex min-h-[44px] items-center justify-between px-1 text-left text-base font-medium ${
                    active ? 'font-semibold text-[#B83227]' : 'text-[#101418]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="text-sm text-[#B83227]">Current</span>}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => handleSelect('practice')}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#101418] px-4 text-sm font-semibold text-white hover:bg-[#B83227]"
          >
            Start studying
          </button>
        </nav>
      )}
    </header>
  );
}
