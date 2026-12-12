import type { AppView } from './Header';

interface FooterProps {
  onNavigate: (view: AppView, subTab?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (view: AppView, subTab?: string) => {
    onNavigate(view, subTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print mt-auto border-t border-[#222830] bg-[#101418] text-[#D1D5DB]">
      <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <div className="flex items-baseline gap-2 font-editorial text-[23px] font-extrabold tracking-[-0.04em] text-white">
              <span>Zixing</span>
              <span className="font-hanzi text-base font-semibold text-[#E26D62]" aria-hidden="true">
                字行
              </span>
            </div>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-[#9CA3AF]">
              A Mandarin learning studio built around the official HSK 3.0 standard, university
              textbooks, live tone training, and interactive character writing.
            </p>
            <p className="mt-6 text-sm text-[#9CA3AF] tabular-nums">
              11,000 HSK 3.0 words · 9,574 Hanzi · 40 mock exams
            </p>
          </div>

          {/* Column 2: HSK & Curriculum */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Curriculum</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'HSK 3.0 mock tests', view: 'mock-tests' as const, tab: 'hsk-1' },
                { label: 'HSK 3.0 and 2.0 lexicon', view: 'curriculum' as const, tab: 'hsk' },
                { label: 'HSK grammar library', view: 'curriculum' as const, tab: 'grammar' },
                { label: 'Graded reading library', view: 'curriculum' as const, tab: 'reading' },
                { label: 'University textbook tracks', view: 'curriculum' as const, tab: 'courses' },
                { label: 'Classic Tang poetry', view: 'curriculum' as const, tab: 'poetry' },
                { label: 'My vocabulary vault', view: 'curriculum' as const, tab: 'vault' },
                { label: 'HSK level checker', view: 'worksheets' as const, tab: 'hsk-checker' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => go(link.view, link.tab)}
                    className="text-[#9CA3AF] hover:text-white cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Language Studio */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Studio</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Idiom explorer', view: 'studio' as const, tab: 'idioms' },
                { label: 'Synonym comparison', view: 'studio' as const, tab: 'synonyms' },
                { label: 'Collocation trainer', view: 'studio' as const, tab: 'collocations' },
                { label: 'Measures & complements', view: 'studio' as const, tab: 'measure-complements' },
                { label: 'Classical Chinese', view: 'studio' as const, tab: 'classical' },
                { label: 'Academic Chinese', view: 'studio' as const, tab: 'academic' },
                { label: 'Formal vs informal', view: 'studio' as const, tab: 'register' },
                { label: 'Writing assistant', view: 'studio' as const, tab: 'writing' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => go(link.view, link.tab)}
                    className="text-[#9CA3AF] hover:text-white cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Practice, Dictionary & Print */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Practice &amp; reference</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Speaking & tone trainer', view: 'practice' as const, tab: 'speaking' },
                { label: 'Character dictionary', view: 'dictionary' as const, tab: 'lookup' },
                { label: 'Kangxi radicals', view: 'dictionary' as const, tab: 'radicals' },
                { label: 'Four-tone Pinyin chart', view: 'dictionary' as const, tab: 'pinyin-chart' },
                { label: 'Simplified and Traditional', view: 'dictionary' as const, tab: 'traditional' },
                { label: 'Worksheet generator', view: 'worksheets' as const, tab: 'generator' },
                { label: 'Blank practice paper', view: 'worksheets' as const, tab: 'blank-paper' },
                { label: 'Pinyin & name tools', view: 'worksheets' as const, tab: 'pinyin' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => go(link.view, link.tab)}
                    className="text-[#9CA3AF] hover:text-white cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[#222830] pt-6 text-sm text-[#9CA3AF] sm:flex-row sm:items-center">
          <p>© 2026 Zixing. Independent Mandarin and HSK 3.0 study platform.</p>
          <p className="tabular-nums">HSK 3.0 · HSK 2.0 · Simplified &amp; Traditional</p>
        </div>
      </div>
    </footer>
  );
}
