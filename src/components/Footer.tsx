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
    <footer className="no-print grid-band border-t border-[#E5E5E0] bg-white text-[#0B0B0A]">
      <div className="grid grid-cols-1 divide-y divide-[#E5E5E0] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Col 1: Brand & Colophon */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4 lg:p-10">
          <div>
            <div className="font-editorial text-2xl font-semibold tracking-[-0.03em]">
              Zixing
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#555550]">
              Chinese stroke-order atlas, handwriting drill desk, printable calligraphy grid
              sheets, and official HSK 3.0 &amp; textbook curricula.
            </p>
          </div>
          <p className="mt-8 font-mono text-[11px] text-[#8A8A84] tabular-nums">
            9,574 Hanzi · 11,000 HSK 3.0 Words · 293 Radicals
          </p>
        </div>

        {/* Col 2: Dictionary */}
        <div className="p-6 sm:p-8 lg:col-span-2 lg:p-10">
          <h3 className="font-mono text-[11px] font-medium text-[#8A8A84]">
            Dictionary
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { label: 'Stroke Lookup', view: 'dictionary' as const, tab: 'lookup' },
              { label: 'Kangxi Radicals', view: 'dictionary' as const, tab: 'radicals' },
              { label: 'Character Compare', view: 'dictionary' as const, tab: 'compare' },
              { label: 'Pinyin Chart', view: 'dictionary' as const, tab: 'pinyin-chart' },
              { label: 'Simplified ↔ Traditional', view: 'dictionary' as const, tab: 'traditional' },
              { label: 'HSK 3.0 & 2.0', view: 'curriculum' as const, tab: 'hsk' },
            ].map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  onClick={() => go(link.view, link.tab)}
                  className="text-[#0B0B0A] hover:text-[#D93025] cursor-pointer transition-colors"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Practice & Review */}
        <div className="p-6 sm:p-8 lg:col-span-3 lg:p-10">
          <h3 className="font-mono text-[11px] font-medium text-[#8A8A84]">
            Practice &amp; Study
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { label: 'Writing Practice', view: 'practice' as const, tab: 'drill' },
              { label: 'Sentence & Passage Mode', view: 'practice' as const, tab: 'sentence' },
              { label: 'SRS Flashcards', view: 'practice' as const, tab: 'flashcards' },
              { label: 'Audio Dictation', view: 'practice' as const, tab: 'dictation' },
              { label: 'Hanzi Sticker Match', view: 'practice' as const, tab: 'match' },
              { label: 'My Vocabulary Vault', view: 'curriculum' as const, tab: 'vault' },
            ].map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  onClick={() => go(link.view, link.tab)}
                  className="text-[#0B0B0A] hover:text-[#D93025] cursor-pointer transition-colors"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Worksheets & Curriculum */}
        <div className="p-6 sm:p-8 lg:col-span-3 lg:p-10">
          <h3 className="font-mono text-[11px] font-medium text-[#8A8A84]">
            Worksheets &amp; Library
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { label: 'Worksheet Generator', view: 'worksheets' as const, tab: 'generator' },
              { label: 'Blank Writing Paper', view: 'worksheets' as const, tab: 'blank-paper' },
              { label: 'HSK Level Checker', view: 'worksheets' as const, tab: 'hsk-checker' },
              { label: 'Pinyin Converter', view: 'worksheets' as const, tab: 'pinyin' },
              { label: 'Zodiac & Chinese Names', view: 'worksheets' as const, tab: 'culture' },
              { label: '8 Textbook Courses', view: 'curriculum' as const, tab: 'courses' },
              { label: 'Classic Tang Poetry', view: 'curriculum' as const, tab: 'poetry' },
            ].map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  onClick={() => go(link.view, link.tab)}
                  className="text-[#0B0B0A] hover:text-[#D93025] cursor-pointer transition-colors"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col items-start justify-between gap-3 border-t border-[#E5E5E0] bg-[#F7F7F5] px-6 py-4 text-xs text-[#555550] sm:flex-row sm:items-center lg:px-10">
        <p>© 2026 Zixing. Open Chinese writing studio for personal and classroom study.</p>
        <p className="font-mono text-[11px] text-[#8A8A84]">
          Mi Zi Ge · Tian Zi Ge · Official HSK 3.0
        </p>
      </div>
    </footer>
  );
}
