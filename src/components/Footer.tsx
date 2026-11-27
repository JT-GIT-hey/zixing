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
    <footer className="no-print border-t border-[#E2DFD7] bg-[#FAF9F6] text-[#111110]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 divide-y divide-[#E2DFD7] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Col 1: Brand & Statement */}
          <div className="py-10 lg:col-span-4 lg:pr-10">
            <div className="font-editorial text-2xl font-semibold tracking-tight">
              Zixing
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5C5B57]">
              Architectural Chinese stroke order dictionary, interactive writing drills,
              unlimited watermark-free worksheets, and complete HSK 2.0 &amp; 3.0 study tools —
              every feature open and free for learners worldwide.
            </p>
            <p className="mt-6 text-xs text-[#8C8A84]">
              9,500+ animated characters · Make Me a Hanzi vector data · Zero paywalls
            </p>
          </div>

          {/* Col 2: Dictionary */}
          <div className="py-8 lg:col-span-2 lg:px-8 lg:py-10">
            <h3 className="text-xs font-semibold tracking-wide text-[#5C5B57]">
              Dictionary
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => go('dictionary', 'lookup')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  Stroke Order Lookup
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('dictionary', 'radicals')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  Radical &amp; Component Index
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('dictionary', 'compare')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  Character Compare
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('dictionary', 'pinyin-chart')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  Interactive Pinyin Chart
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('dictionary', 'traditional')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  Simplified ↔ Traditional
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('curriculum', 'hsk')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  HSK 3.0 &amp; 2.0 Lists
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Practice & Review */}
          <div className="py-8 lg:col-span-3 lg:px-8 lg:py-10">
            <h3 className="text-xs font-semibold tracking-wide text-[#5C5B57]">
              Practice &amp; Review
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => go('practice', 'drill')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  Interactive Writing Practice
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('practice', 'sentence')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  Sentence &amp; Passage Mode
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('practice', 'flashcards')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  SRS Flashcard Review
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('practice', 'dictation')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  Audio Dictation Practice
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('practice', 'match')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  Hanzi Sticker Match
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('curriculum', 'vault')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  My Vocabulary Vault
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Worksheets & Tools */}
          <div className="py-8 lg:col-span-3 lg:pl-8 lg:py-10">
            <h3 className="text-xs font-semibold tracking-wide text-[#5C5B57]">
              Worksheets &amp; Utilities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => go('worksheets', 'generator')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  Unlimited Worksheet Generator
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('worksheets', 'blank-paper')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  Blank Writing Paper
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('worksheets', 'hsk-checker')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  HSK Level Checker
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('worksheets', 'pinyin')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  Chinese to Pinyin Converter
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('worksheets', 'culture')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  Zodiac &amp; Name Generator
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('curriculum', 'courses')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  Chinese Textbook Courses
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('curriculum', 'poetry')}
                  className="text-[#111110] hover:text-[#C8281E] cursor-pointer transition-colors"
                >
                  Classic Tang Poetry
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#E2DFD7] py-6 text-xs text-[#5C5B57] sm:flex-row sm:items-center">
          <p>© 2026 Zixing. All tools and printable worksheets free for personal &amp; classroom study.</p>
          <p className="font-mono text-[#8C8A84]">
            Tian Zi Ge · Mi Zi Ge · HSK 2.0 &amp; 3.0
          </p>
        </div>
      </div>
    </footer>
  );
}
