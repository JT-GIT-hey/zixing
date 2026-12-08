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
    <footer className="no-print mt-auto border-t border-slate-800 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand Summary */}
          <div className="lg:col-span-4">
            <div className="font-editorial text-xl font-bold tracking-[-0.03em] text-white">
              Zixing
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              A modern Mandarin learning platform built around the official HSK 3.0 standard,
              university textbooks, spaced repetition, and interactive character study.
            </p>
            <p className="mt-6 font-mono text-xs text-slate-400 tabular-nums">
              11,000 HSK 3.0 Words · 9,574 Hanzi · 8 Textbook Tracks
            </p>
          </div>

          {/* Col 2: HSK & Curriculum */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              HSK &amp; Curriculum
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'HSK 3.0 Mock Tests (40)', view: 'mock-tests' as const, tab: 'hsk-1' },
                { label: 'HSK 3.0 & 2.0 Lexicon', view: 'curriculum' as const, tab: 'hsk' },
                { label: 'HSK Grammar Library', view: 'curriculum' as const, tab: 'grammar' },
                { label: 'Graded Reading Library', view: 'curriculum' as const, tab: 'reading' },
                { label: '8 Textbook Courses', view: 'curriculum' as const, tab: 'courses' },
                { label: 'Classic Tang Poetry', view: 'curriculum' as const, tab: 'poetry' },
                { label: 'My Vocabulary Vault', view: 'curriculum' as const, tab: 'vault' },
                { label: 'HSK Level Checker', view: 'worksheets' as const, tab: 'hsk-checker' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => go(link.view, link.tab)}
                    className="text-slate-400 transition-colors hover:text-[#2DD4BF] cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Language Studio & Practice */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              Language Studio
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Idiom Explorer (成语)', view: 'studio' as const, tab: 'idioms' },
                { label: 'Synonym Comparison', view: 'studio' as const, tab: 'synonyms' },
                { label: 'Collocation Trainer', view: 'studio' as const, tab: 'collocations' },
                { label: 'Measure & Complements', view: 'studio' as const, tab: 'measure-complements' },
                { label: 'Classical Chinese', view: 'studio' as const, tab: 'classical' },
                { label: 'Academic Chinese', view: 'studio' as const, tab: 'academic' },
                { label: 'Formal vs Informal', view: 'studio' as const, tab: 'register' },
                { label: 'Writing Assistant', view: 'studio' as const, tab: 'writing' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => go(link.view, link.tab)}
                    className="text-slate-400 transition-colors hover:text-[#2DD4BF] cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Reference & Tools */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              Dictionary &amp; Sheets
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Speaking & Tone Trainer', view: 'practice' as const, tab: 'speaking' },
                { label: 'Character Dictionary', view: 'dictionary' as const, tab: 'lookup' },
                { label: 'Kangxi Radicals (293)', view: 'dictionary' as const, tab: 'radicals' },
                { label: '4-Tone Pinyin Chart', view: 'dictionary' as const, tab: 'pinyin-chart' },
                { label: 'Simplified ↔ Traditional', view: 'dictionary' as const, tab: 'traditional' },
                { label: 'Worksheet Generator', view: 'worksheets' as const, tab: 'generator' },
                { label: 'Blank Practice Paper', view: 'worksheets' as const, tab: 'blank-paper' },
                { label: 'Pinyin & Name Tools', view: 'worksheets' as const, tab: 'pinyin' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => go(link.view, link.tab)}
                    className="text-slate-400 transition-colors hover:text-[#2DD4BF] cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 Zixing. Independent Mandarin &amp; HSK 3.0 study platform.</p>
          <p className="font-mono text-[11px] text-slate-500">
            HSK 3.0 · HSK 2.0 · Simplified &amp; Traditional
          </p>
        </div>
      </div>
    </footer>
  );
}
