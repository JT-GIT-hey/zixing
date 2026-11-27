import { useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Play,
  PenLine,
  Search,
  Volume2,
} from 'lucide-react';
import {
  BASIC_STROKES,
  COMPONENT_FAMILIES,
  FAQ_ITEMS,
  HANZI_CATALOG,
  HSK_LEVEL_SUMMARIES,
  STROKE_RULES,
  TEXTBOOK_SERIES,
} from '../data/hanziCatalog';
import { resolveHanziEntry, searchCatalog } from '../utils/hanziLogic';
import { speakMandarin } from '../utils/speech';
import { HanziCanvas, type HanziCanvasHandle } from './HanziCanvas';
import type { AppView } from './Header';

const HERO_SPECIMENS = ['永', '汉', '清', '国', '爱', '学'];

const INKSTONE_IMG = '/src/assets/images/hero_inkstone_atelier_1795798523645.jpg';
const BRUSH_STUDY_IMG = '/src/assets/images/editorial_calligraphy_brush_1795798527402.jpg';
const WORKSHEETS_IMG = '/src/assets/images/studio_paper_worksheets_1795798527562.jpg';

interface HomeViewProps {
  onOpenChar: (char: string) => void;
  onNavigate: (view: AppView, subTab?: string) => void;
  onStartPracticeWithChars: (chars: string) => void;
  onGenerateWorksheetWithChars: (chars: string) => void;
  onOpenCourse: (seriesId: string) => void;
  onOpenHskLevel: (level: number) => void;
}

export function HomeView({
  onOpenChar,
  onNavigate,
  onStartPracticeWithChars,
  onGenerateWorksheetWithChars,
  onOpenCourse,
  onOpenHskLevel,
}: HomeViewProps) {
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [heroChar, setHeroChar] = useState('永');
  const [heroMode, setHeroMode] = useState<'animate' | 'quiz'>('animate');
  const [heroMistakes, setHeroMistakes] = useState<number | null>(null);
  const [heroQuizDone, setHeroQuizDone] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const heroCanvasRef = useRef<HanziCanvasHandle>(null);

  const heroEntry = resolveHanziEntry(heroChar) || HANZI_CATALOG[0];
  const suggestions = query.trim() ? searchCatalog(query).slice(0, 6) : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const matches = searchCatalog(query);
    if (matches.length > 0) {
      onOpenChar(matches[0].char);
      setQuery('');
      setSearchFocused(false);
    }
  };

  const selectHeroChar = (ch: string) => {
    setHeroChar(ch);
    setHeroMode('animate');
    setHeroMistakes(null);
    setHeroQuizDone(false);
  };

  return (
    <div className="bg-[#FAF9F6] text-[#111110]">
      {/* ============================================================
          SECTION 1: ARCHITECTURAL HERO SPLIT (12-COL EXPOSED GRID)
         ============================================================ */}
      <section className="border-b border-[#E2DFD7]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch lg:divide-x lg:divide-[#E2DFD7]">
            {/* Left 7 Cols: Editorial Typography + Live Character Search */}
            <div className="flex flex-col justify-between py-12 lg:col-span-7 lg:py-16 lg:pr-12">
              <div>
                <p className="font-mono text-xs tracking-wide text-[#5C5B57]">
                  01. Stroke Order Atlas · HSK 2.0 &amp; 3.0 · All Pro Tools Free
                </p>

                <h1 className="mt-5 font-editorial text-4xl leading-[1.08] font-medium tracking-tight text-[#111110] sm:text-5xl lg:text-[3.5rem]">
                  Chinese Stroke Order, Studied as Architecture.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C5B57]">
                  Master authentic stroke sequences, practice handwriting in guided or recall
                  mode, generate unlimited watermark-free printable worksheets, and drill
                  complete HSK 3.0 and textbook curricula — without paywalls or daily limits.
                </p>

                {/* Instant Dictionary & Pinyin Search Bar */}
                <div className="relative mt-8 max-w-xl">
                  <form onSubmit={handleSearchSubmit} className="flex border border-[#111110] bg-white">
                    <label htmlFor="hero-hanzi-search" className="sr-only">
                      Search Chinese character, pinyin, or English meaning
                    </label>
                    <div className="flex flex-1 items-center gap-3 px-4">
                      <Search className="h-4 w-4 shrink-0 text-[#5C5B57]" aria-hidden="true" />
                      <input
                        id="hero-hanzi-search"
                        type="text"
                        value={query}
                        onFocus={() => setSearchFocused(true)}
                        onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Character (清, 汉), pinyin, or meaning..."
                        className="h-12 w-full bg-transparent text-sm text-[#111110] placeholder:text-[#8C8A84] focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={!query.trim()}
                      className="bg-[#111110] px-6 text-xs font-semibold tracking-wide text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#C8281E] disabled:cursor-not-allowed disabled:bg-[#8C8A84]"
                    >
                      Inspect
                    </button>
                  </form>

                  {/* Autocomplete Dropdown */}
                  {searchFocused && suggestions.length > 0 && (
                    <div
                      role="listbox"
                      aria-label="Character search suggestions"
                      className="absolute right-0 left-0 z-30 mt-1 border border-[#111110] bg-white shadow-lg"
                    >
                      {suggestions.map((item) => (
                        <button
                          key={item.char}
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            onOpenChar(item.char);
                            setQuery('');
                            setSearchFocused(false);
                          }}
                          className="flex w-full items-center justify-between border-b border-[#E2DFD7] px-4 py-2.5 text-left last:border-b-0 hover:bg-[#F2F0EB] cursor-pointer"
                        >
                          <div className="flex items-baseline gap-3">
                            <span className="font-hanzi text-2xl text-[#111110]">{item.char}</span>
                            <span className="font-mono text-xs text-[#C8281E]">{item.pinyin}</span>
                            <span className="text-xs text-[#5C5B57]">{item.meaning}</span>
                          </div>
                          <span className="font-mono text-xs text-[#8C8A84] tabular-nums">
                            {item.hsk3 ? `HSK ${item.hsk3}` : 'Live'}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Quick Jump Specimen Strip (unboxed typographic links) */}
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5C5B57]">
                    <span>Quick lookup:</span>
                    {['清', '汉', '国', '爱', '墨', '笔', '静'].map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => onOpenChar(ch)}
                        className="font-hanzi text-sm text-[#111110] underline decoration-[#CCC8BD] underline-offset-4 hover:text-[#C8281E] hover:decoration-[#C8281E] cursor-pointer"
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Clean Unboxed Quantitative Proof Row */}
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#E2DFD7] pt-6">
                <div>
                  <div className="font-mono text-xl font-medium text-[#111110] tabular-nums">
                    9,500+
                  </div>
                  <div className="mt-1 text-xs text-[#5C5B57]">Animated characters</div>
                </div>
                <div>
                  <div className="font-mono text-xl font-medium text-[#111110] tabular-nums">
                    1,000
                  </div>
                  <div className="mt-1 text-xs text-[#5C5B57]">Chars per free PDF sheet</div>
                </div>
                <div>
                  <div className="font-mono text-xl font-medium text-[#111110] tabular-nums">
                    HSK 1–9
                  </div>
                  <div className="mt-1 text-xs text-[#5C5B57]">2.0 &amp; 3.0 full curriculum</div>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Live Interactive Stroke Specimen Stage */}
            <div className="flex flex-col justify-between border-t border-[#E2DFD7] py-10 lg:col-span-5 lg:border-t-0 lg:py-16 lg:pl-12">
              <div className="flex items-center justify-between border-b border-[#E2DFD7] pb-4">
                <div>
                  <div className="font-mono text-xs text-[#5C5B57]">
                    Live Specimen · {heroEntry.pinyin}
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-[#111110]">
                    {heroEntry.meaning}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakMandarin(heroChar)}
                    aria-label={`Pronounce ${heroChar}`}
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#E2DFD7] bg-white text-[#111110] hover:border-[#111110] cursor-pointer transition-colors"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenChar(heroChar)}
                    className="inline-flex h-9 items-center gap-1.5 border border-[#E2DFD7] bg-white px-3 text-xs font-medium text-[#111110] whitespace-nowrap hover:border-[#111110] cursor-pointer transition-colors"
                  >
                    Full Sheet <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Center Interactive Canvas */}
              <div className="my-6 flex flex-col items-center">
                <HanziCanvas
                  ref={heroCanvasRef}
                  char={heroChar}
                  size={252}
                  mode={heroMode}
                  gridStyle="mizige"
                  showOutline
                  highlightRadical
                  autoAnimate={heroMode === 'animate'}
                  testId="hero-hanzi-canvas"
                  onQuizComplete={(summary) => {
                    setHeroMistakes(summary.totalMistakes);
                    setHeroQuizDone(true);
                  }}
                />

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setHeroMode('animate');
                      setHeroQuizDone(false);
                      setTimeout(() => heroCanvasRef.current?.animate(), 30);
                    }}
                    className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      heroMode === 'animate'
                        ? 'border-[#111110] bg-[#111110] text-white'
                        : 'border-[#E2DFD7] bg-white text-[#111110] hover:border-[#111110]'
                    }`}
                  >
                    <Play className="h-3.5 w-3.5" /> Animate
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setHeroMode('quiz');
                      setHeroQuizDone(false);
                      setHeroMistakes(null);
                    }}
                    className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      heroMode === 'quiz'
                        ? 'border-[#C8281E] bg-[#C8281E] text-white'
                        : 'border-[#E2DFD7] bg-white text-[#111110] hover:border-[#111110]'
                    }`}
                  >
                    <PenLine className="h-3.5 w-3.5" /> Trace Here
                  </button>
                </div>

                {heroMode === 'quiz' && (
                  <p className="mt-2 text-xs text-[#5C5B57]">
                    {heroQuizDone
                      ? `Completed “${heroChar}” with ${heroMistakes ?? 0} mistake(s).`
                      : 'Draw each stroke directly on the Mi Zi Ge grid.'}
                  </p>
                )}
              </div>

              {/* Specimen Switcher Row */}
              <div className="flex items-center justify-between border-t border-[#E2DFD7] pt-4">
                <span className="font-mono text-xs text-[#5C5B57]">Specimen</span>
                <div className="flex items-center gap-1">
                  {HERO_SPECIMENS.map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => selectHeroChar(ch)}
                      aria-label={`Select specimen ${ch}`}
                      className={`flex h-9 w-9 items-center justify-center border font-hanzi text-base cursor-pointer transition-colors ${
                        heroChar === ch
                          ? 'border-[#C8281E] bg-[#C8281E] text-white'
                          : 'border-[#E2DFD7] bg-white text-[#111110] hover:border-[#111110]'
                      }`}
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: THREE-PILLAR ARCHITECTURAL CAPABILITY MATRIX
          (Learn / Practice / Review — Every Pro Feature Included Free)
         ============================================================ */}
      <section className="border-b border-[#E2DFD7] bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 divide-y divide-[#E2DFD7] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {/* Pillar 01: Learn */}
            <div className="py-10 lg:pr-8">
              <div className="flex items-baseline justify-between border-b border-[#E2DFD7] pb-4">
                <h2 className="font-editorial text-2xl font-medium">01. Learn</h2>
                <span className="font-mono text-xs text-[#5C5B57]">Stroke &amp; Structure</span>
              </div>
              <div className="divide-y divide-[#E2DFD7]">
                <button
                  type="button"
                  onClick={() => onNavigate('dictionary', 'lookup')}
                  className="group flex w-full items-start justify-between py-5 text-left cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#111110] group-hover:text-[#C8281E] transition-colors">
                      Stroke Order &amp; Dictionary
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5B57]">
                      Animated stroke frames, radical etymology, pinyin audio, and side-by-side character compare.
                    </p>
                  </div>
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#8C8A84] group-hover:translate-x-0.5 group-hover:text-[#C8281E] transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('curriculum', 'hsk')}
                  className="group flex w-full items-start justify-between py-5 text-left cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#111110] group-hover:text-[#C8281E] transition-colors">
                      HSK 2.0 &amp; 3.0 Vocabulary
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5B57]">
                      Official graded word lists from HSK Level 1 through the HSK 7–9 Advanced Band.
                    </p>
                  </div>
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#8C8A84] group-hover:translate-x-0.5 group-hover:text-[#C8281E] transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('curriculum', 'courses')}
                  className="group flex w-full items-start justify-between py-5 text-left cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#111110] group-hover:text-[#C8281E] transition-colors">
                      Chinese Textbook Courses
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5B57]">
                      8 major textbook tracks including HSK Standard Course and Integrated Chinese 4th Ed.
                    </p>
                  </div>
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#8C8A84] group-hover:translate-x-0.5 group-hover:text-[#C8281E] transition-transform" />
                </button>
              </div>
            </div>

            {/* Pillar 02: Practice */}
            <div className="py-10 lg:px-8">
              <div className="flex items-baseline justify-between border-b border-[#E2DFD7] pb-4">
                <h2 className="font-editorial text-2xl font-medium">02. Practice</h2>
                <span className="font-mono text-xs text-[#C8281E]">All Pro Modes Unlocked</span>
              </div>
              <div className="divide-y divide-[#E2DFD7]">
                <button
                  type="button"
                  onClick={() => onNavigate('practice', 'drill')}
                  className="group flex w-full items-start justify-between py-5 text-left cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#111110] group-hover:text-[#C8281E] transition-colors">
                      Interactive Writing &amp; Passage Drills
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5B57]">
                      Guided tracing, blind recall, and full sentence/poetry passage sessions with stroke validation.
                    </p>
                  </div>
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#8C8A84] group-hover:translate-x-0.5 group-hover:text-[#C8281E] transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('worksheets', 'generator')}
                  className="group flex w-full items-start justify-between py-5 text-left cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#111110] group-hover:text-[#C8281E] transition-colors">
                      Unlimited Printable Worksheet Generator
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5B57]">
                      Up to 1,000 characters per sheet with stroke-order guides, pinyin headers, and zero watermarks.
                    </p>
                  </div>
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#8C8A84] group-hover:translate-x-0.5 group-hover:text-[#C8281E] transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('worksheets', 'hsk-checker')}
                  className="group flex w-full items-start justify-between py-5 text-left cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#111110] group-hover:text-[#C8281E] transition-colors">
                      HSK Level Checker &amp; Pinyin Converter
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5B57]">
                      Unlimited text analysis against HSK 3.0 &amp; 2.0 bands plus ruby-annotated pinyin conversion.
                    </p>
                  </div>
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#8C8A84] group-hover:translate-x-0.5 group-hover:text-[#C8281E] transition-transform" />
                </button>
              </div>
            </div>

            {/* Pillar 03: Review */}
            <div className="py-10 lg:pl-8">
              <div className="flex items-baseline justify-between border-b border-[#E2DFD7] pb-4">
                <h2 className="font-editorial text-2xl font-medium">03. Review</h2>
                <span className="font-mono text-xs text-[#5C5B57]">Active Recall</span>
              </div>
              <div className="divide-y divide-[#E2DFD7]">
                <button
                  type="button"
                  onClick={() => onNavigate('practice', 'flashcards')}
                  className="group flex w-full items-start justify-between py-5 text-left cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#111110] group-hover:text-[#C8281E] transition-colors">
                      SRS Flashcard Review
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5B57]">
                      Spaced-repetition scheduling across HSK levels and personal study lists with live stroke playback.
                    </p>
                  </div>
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#8C8A84] group-hover:translate-x-0.5 group-hover:text-[#C8281E] transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('practice', 'dictation')}
                  className="group flex w-full items-start justify-between py-5 text-left cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#111110] group-hover:text-[#C8281E] transition-colors">
                      Audio Dictation Practice
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5B57]">
                      Hear native Mandarin pronunciation and write characters from pure memory on the grid.
                    </p>
                  </div>
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#8C8A84] group-hover:translate-x-0.5 group-hover:text-[#C8281E] transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('curriculum', 'vault')}
                  className="group flex w-full items-start justify-between py-5 text-left cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#111110] group-hover:text-[#C8281E] transition-colors">
                      My Vocabulary Vault
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5B57]">
                      Bookmark characters from anywhere, build custom drill decks, or export CSV &amp; print sheets.
                    </p>
                  </div>
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#8C8A84] group-hover:translate-x-0.5 group-hover:text-[#C8281E] transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {/* 5-Column Exposed Studio Strip: Direct Access to Dedicated Tools */}
          <div className="grid grid-cols-1 divide-y divide-[#E2DFD7] border-t border-[#E2DFD7] sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
            {(
              [
                {
                  path: '/pinyin',
                  title: 'Interactive Pinyin Chart',
                  meta: '405 syllables · 4-tone audio',
                  view: 'dictionary' as const,
                  subTab: 'pinyin-chart',
                },
                {
                  path: '/tools/hanzi-sticker-match',
                  title: 'Hanzi Sticker Match',
                  meta: 'Visual pairing game · HSK 1–4',
                  view: 'practice' as const,
                  subTab: 'match',
                },
                {
                  path: '/poetry',
                  title: 'Tang Poetry Library',
                  meta: '16 classic poems · recitation',
                  view: 'curriculum' as const,
                  subTab: 'poetry',
                },
                {
                  path: '/traditional',
                  title: 'Simplified ↔ Traditional',
                  meta: '汉↔漢 stroke & text converter',
                  view: 'dictionary' as const,
                  subTab: 'traditional',
                },
                {
                  path: '/worksheets/chinese-writing-paper',
                  title: 'Blank Writing Paper',
                  meta: 'Mi Zi Ge · Tian Zi Ge · A4/Letter',
                  view: 'worksheets' as const,
                  subTab: 'blank-paper',
                },
              ] as const
            ).map((tool) => (
              <button
                key={tool.path}
                type="button"
                onClick={() => onNavigate(tool.view, tool.subTab)}
                className="group flex flex-col justify-between py-5 text-left transition-colors hover:bg-[#FAF9F6] lg:px-5 lg:first:pl-0 lg:last:pr-0 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#111110] group-hover:text-[#C8281E] transition-colors">
                    {tool.title}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#8C8A84] group-hover:translate-x-0.5 group-hover:text-[#C8281E] transition-transform" />
                </div>
                <span className="mt-1.5 font-mono text-[11px] text-[#5C5B57]">{tool.meta}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: EDITORIAL STUDIO PHOTOGRAPHY & WHY STROKE ORDER MATTERS
         ============================================================ */}
      <section className="border-b border-[#E2DFD7]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch lg:divide-x lg:divide-[#E2DFD7]">
            {/* Left Image Frame */}
            <div className="py-10 lg:col-span-5 lg:py-14 lg:pr-10">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E2DFD7] bg-[#F2F0EB]">
                {!imgErrors.inkstone ? (
                  <img
                    src={INKSTONE_IMG}
                    alt="Carved black inkstone, bamboo calligraphy brush on porcelain rest, and cinnabar stone seal on pale travertine"
                    referrerPolicy="no-referrer"
                    onError={() => setImgErrors((p) => ({ ...p, inkstone: true }))}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center font-hanzi text-6xl text-[#8C8A84]">
                    笔墨
                  </div>
                )}
              </div>
              <p className="mt-3 font-editorial text-xs italic text-[#5C5B57]">
                Fig. 01 — Four Treasures of the Study: balanced sequence produces natural proportion and velocity.
              </p>
            </div>

            {/* Right Editorial Prose + 3 Principles */}
            <div className="flex flex-col justify-between border-t border-[#E2DFD7] py-10 lg:col-span-7 lg:border-t-0 lg:py-14 lg:pl-12">
              <div>
                <p className="font-mono text-xs text-[#5C5B57]">02. Foundation</p>
                <h2 className="mt-3 font-editorial text-3xl font-medium tracking-tight sm:text-4xl">
                  Why Correct Stroke Order (笔顺) Matters
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5C5B57]">
                  Chinese characters are built like modular architecture. Following standard stroke
                  sequence aligns hand momentum with character geometry, turning complex 14-stroke
                  forms into effortless spatial rhythm.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 divide-y divide-[#E2DFD7] border-t border-[#E2DFD7] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="py-6 sm:pr-6">
                  <div className="font-mono text-xs text-[#C8281E]">01</div>
                  <h3 className="mt-2 text-sm font-semibold text-[#111110]">
                    Develop Muscle Memory
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C5B57]">
                    Consistent stroke trajectories encode characters kinesthetically so recall stays reliable under pressure.
                  </p>
                </div>
                <div className="py-6 sm:px-6">
                  <div className="font-mono text-xs text-[#C8281E]">02</div>
                  <h3 className="mt-2 text-sm font-semibold text-[#111110]">
                    Architectural Proportion
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C5B57]">
                    Proper sequence positions each radical cleanly inside the square frame, yielding natural native balance.
                  </p>
                </div>
                <div className="py-6 sm:pl-6">
                  <div className="font-mono text-xs text-[#C8281E]">03</div>
                  <h3 className="mt-2 text-sm font-semibold text-[#111110]">
                    Fluency &amp; Exam Speed
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C5B57]">
                    Standardized stroke order minimizes pen travel and matches official HSK and school grading standards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: THE 8 BASIC RULES OF CHINESE STROKE ORDER (4x2 GRID)
         ============================================================ */}
      <section className="border-b border-[#E2DFD7] bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2DFD7] pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs text-[#5C5B57]">03. Canonical Sequence</p>
              <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight sm:text-4xl">
                The 8 Basic Rules of Chinese Stroke Order
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#5C5B57]">
              Click any character specimen to replay its animated sequence, or open its complete stroke sheet in the Dictionary.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 border-t border-l border-[#E2DFD7] sm:grid-cols-2 lg:grid-cols-4">
            {STROKE_RULES.map((rule) => (
              <div
                key={rule.index}
                className="flex flex-col justify-between border-r border-b border-[#E2DFD7] p-6"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-[#5C5B57]">
                    <span>Rule {rule.index}</span>
                    <span>{rule.chineseName}</span>
                  </div>
                  <h3 className="mt-2.5 text-base font-semibold text-[#111110]">{rule.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C5B57]">
                    {rule.description}
                  </p>
                </div>

                <div className="mt-6 flex items-end justify-between gap-4">
                  <HanziCanvas
                    char={rule.char}
                    size={92}
                    mode="animate"
                    gridStyle="tianzige"
                    showOutline
                    highlightRadical={false}
                  />
                  <div className="text-right">
                    <div className="font-mono text-xs text-[#C8281E]">{rule.pinyin}</div>
                    <div className="text-xs text-[#5C5B57]">{rule.meaning}</div>
                    <button
                      type="button"
                      onClick={() => onOpenChar(rule.char)}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#111110] underline decoration-[#CCC8BD] underline-offset-4 hover:text-[#C8281E] cursor-pointer"
                    >
                      Inspect {rule.char}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Compact 6 Basic Strokes Index Strip */}
          <div className="mt-10">
            <div className="flex items-baseline justify-between">
              <h3 className="text-sm font-semibold text-[#111110]">
                The 6 Fundamental Stroke Primitives
              </h3>
              <button
                type="button"
                onClick={() => onStartPracticeWithChars('三中人大永口')}
                className="text-xs font-medium text-[#C8281E] hover:underline cursor-pointer"
              >
                Practice all 6 primitives →
              </button>
            </div>
            <div className="mt-4 grid grid-cols-2 divide-x divide-y divide-[#E2DFD7] border border-[#E2DFD7] sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
              {BASIC_STROKES.map((st) => (
                <button
                  key={st.name}
                  type="button"
                  onClick={() => onOpenChar(st.exampleChar)}
                  className="group p-4 text-left bg-[#FAF9F6] hover:bg-white cursor-pointer transition-colors"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-hanzi text-2xl text-[#111110] group-hover:text-[#C8281E]">
                      {st.chinese}
                    </span>
                    <span className="font-mono text-xs text-[#5C5B57]">{st.pinyin}</span>
                  </div>
                  <div className="mt-2 text-xs font-semibold text-[#111110]">{st.name}</div>
                  <div className="mt-0.5 text-[11px] text-[#5C5B57]">{st.direction}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: LEARN CHARACTERS BY COMPONENTS + WORKSHEET BANNER
         ============================================================ */}
      <section className="border-b border-[#E2DFD7]">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#5C5B57]">04. Structural Decomposition</p>
              <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight sm:text-4xl">
                Learn Characters by Components
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <button
                type="button"
                onClick={() => onNavigate('dictionary', 'radicals')}
                className="inline-flex items-center gap-2 border border-[#111110] bg-white px-4 py-2 text-xs font-medium text-[#111110] hover:bg-[#111110] hover:text-white cursor-pointer transition-colors"
              >
                Explore Radical &amp; Component Index <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* 3-Column Exposed Anatomy Grid (氵 Meaning / 青 Sound / 清 Synthesis) */}
          <div className="mt-8 grid grid-cols-1 divide-y divide-[#E2DFD7] border border-[#E2DFD7] bg-white lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {COMPONENT_FAMILIES.slice(0, 2).map((fam) => (
              <div key={fam.symbol} className="flex flex-col justify-between p-7">
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-hanzi text-5xl text-[#C8281E]">{fam.symbol}</span>
                    <span className="font-mono text-xs text-[#5C5B57]">
                      {fam.role} · {fam.pinyin}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#111110]">{fam.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C5B57]">{fam.description}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E2DFD7] pt-4">
                  {fam.members.map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => onOpenChar(ch)}
                      className="flex h-9 w-9 items-center justify-center border border-[#E2DFD7] bg-[#FAF9F6] font-hanzi text-base text-[#111110] hover:border-[#111110] hover:bg-white cursor-pointer transition-colors"
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Synthesis Column: 清 = 氵 + 青 */}
            <div className="flex flex-col justify-between bg-[#F2F0EB]/60 p-7">
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="font-hanzi text-5xl text-[#111110]">清</span>
                  <span className="font-mono text-xs text-[#5C5B57]">氵 + 青 = qīng</span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-[#111110]">
                  Break Before You Write
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5C5B57]">
                  Notice the water meaning component (氵) and sound family (青) first, then drill
                  the 11-stroke character with permanent memory retention.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-[#E2DFD7] pt-4">
                <button
                  type="button"
                  onClick={() => onOpenChar('清')}
                  className="bg-[#111110] px-4 py-2 text-xs font-medium text-white hover:bg-[#C8281E] cursor-pointer transition-colors"
                >
                  Inspect 清
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('dictionary', 'compare')}
                  className="text-xs font-medium text-[#111110] underline underline-offset-4 hover:text-[#C8281E] cursor-pointer"
                >
                  Compare 清 / 请 / 情 / 晴
                </button>
              </div>
            </div>
          </div>

          {/* Editorial Worksheets Promo Strip (Bespoke Flat-Lay Photography) */}
          <div className="mt-12 grid grid-cols-1 border border-[#E2DFD7] bg-white lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between p-8 lg:col-span-6 lg:p-10">
              <div>
                <p className="font-mono text-xs text-[#C8281E]">
                  Unlimited Pro Suite · Free Forever
                </p>
                <h2 className="mt-3 font-editorial text-3xl font-medium tracking-tight">
                  Archival Printable Calligraphy Worksheets
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5B57]">
                  Generate multi-page A4 or Letter practice sheets for up to 1,000 characters in
                  one session. Includes canonical stroke-order guides, pinyin headers, Tian Zi Ge /
                  Mi Zi Ge / Hui Gong Ge grids, and zero watermarks.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onGenerateWorksheetWithChars('永汉清国爱学习写字')}
                  className="bg-[#111110] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#C8281E] cursor-pointer transition-colors"
                >
                  Open Worksheet Generator
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('practice', 'sentence')}
                  className="border border-[#111110] bg-white px-5 py-2.5 text-xs font-medium text-[#111110] hover:bg-[#F2F0EB] cursor-pointer transition-colors"
                >
                  Try Passage Practice
                </button>
              </div>
            </div>
            <div className="relative min-h-[260px] border-t border-[#E2DFD7] bg-[#F2F0EB] lg:col-span-6 lg:border-t-0 lg:border-l">
              {!imgErrors.worksheets ? (
                <img
                  src={WORKSHEETS_IMG}
                  alt="Archival white calligraphy grid paper sheets beside matte black fine-liner pen and steel ruler"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((p) => ({ ...p, worksheets: true }))}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center font-hanzi text-5xl text-[#8C8A84]">
                  田字格
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 6: HSK 3.0 VOCABULARY & 8 TEXTBOOK COURSES
         ============================================================ */}
      <section className="border-b border-[#E2DFD7] bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
          {/* HSK 3.0 Structured Index */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2DFD7] pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs text-[#5C5B57]">05. Graded Curriculum</p>
              <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight">
                HSK 3.0 &amp; 2.0 Vocabulary by Level
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('curriculum', 'hsk')}
              className="text-xs font-medium text-[#C8281E] hover:underline cursor-pointer"
            >
              Browse full HSK 3.0 &amp; 2.0 dictionary →
            </button>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E2DFD7] border-b border-[#E2DFD7] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
            {HSK_LEVEL_SUMMARIES.map((lvl) => (
              <button
                key={lvl.level}
                type="button"
                onClick={() => onOpenHskLevel(lvl.level)}
                className="group flex flex-col justify-between p-6 text-left hover:bg-[#FAF9F6] cursor-pointer transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#5C5B57]">
                    <span>{lvl.band}</span>
                    <span className="font-mono tabular-nums">{lvl.entries3.toLocaleString()} entries</span>
                  </div>
                  <h3 className="mt-2 font-editorial text-xl font-medium text-[#111110] group-hover:text-[#C8281E] transition-colors">
                    {lvl.title}
                  </h3>
                </div>
                <div className="mt-5 font-mono text-xs text-[#8C8A84] tabular-nums">
                  {lvl.chars3} chars · {lvl.words3.toLocaleString()} words
                </div>
              </button>
            ))}

            {/* 8th cell: HSK Level Checker Direct CTA */}
            <button
              type="button"
              onClick={() => onNavigate('worksheets', 'hsk-checker')}
              className="group flex flex-col justify-between bg-[#111110] p-6 text-left text-white hover:bg-[#C8281E] cursor-pointer transition-colors"
            >
              <div>
                <div className="font-mono text-xs text-white/75">Unlimited Tool</div>
                <h3 className="mt-2 font-editorial text-xl font-medium">
                  HSK Level Checker
                </h3>
              </div>
              <div className="mt-5 flex items-center justify-between text-xs text-white/90">
                <span>Analyze any Chinese passage</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </button>
          </div>

          {/* Textbook Courses 4x2 Grid */}
          <div className="mt-14">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs text-[#5C5B57]">06. Textbook Alignment</p>
                <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight">
                  Chinese Courses by Textbook
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('curriculum', 'courses')}
                className="text-xs font-medium text-[#C8281E] hover:underline cursor-pointer"
              >
                Open all 8 textbook tracks →
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 border-t border-l border-[#E2DFD7] sm:grid-cols-2 lg:grid-cols-4">
              {TEXTBOOK_SERIES.map((series) => (
                <button
                  key={series.id}
                  type="button"
                  onClick={() => onOpenCourse(series.id)}
                  className="group flex flex-col justify-between border-r border-b border-[#E2DFD7] p-6 text-left hover:bg-[#FAF9F6] cursor-pointer transition-colors"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2 text-xs text-[#5C5B57]">
                      <span>{series.edition}</span>
                      <span className="font-hanzi text-[#8C8A84]">{series.chineseTitle}</span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-[#111110] group-hover:text-[#C8281E] transition-colors">
                      {series.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C5B57]">
                      {series.description}
                    </p>
                  </div>
                  <div className="mt-4 font-mono text-[11px] text-[#8C8A84]">
                    {series.volumes} · Practice lesson by lesson
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 7: WIDE EDITORIAL REST + CULTURE UTILITIES + FAQ
         ============================================================ */}
      <section className="border-b border-[#E2DFD7]">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
          {/* Editorial Wide Plate */}
          <div className="relative aspect-[21/8] w-full overflow-hidden border border-[#E2DFD7] bg-[#111110]">
            {!imgErrors.brush ? (
              <img
                src={BRUSH_STUDY_IMG}
                alt="Sumi ink brushwork on handmade Xuan rice paper resting on an architectural drafting table with vermilion wax seal"
                referrerPolicy="no-referrer"
                onError={() => setImgErrors((p) => ({ ...p, brush: true }))}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center font-hanzi text-7xl text-white/20">
                书法
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
            <div className="absolute right-0 bottom-0 left-0 flex flex-col justify-between gap-4 p-6 text-white sm:flex-row sm:items-end sm:p-10">
              <div>
                <p className="font-mono text-xs text-white/80">
                  Classic Poetry &amp; Cultural Tools
                </p>
                <h2 className="mt-2 font-editorial text-2xl font-medium sm:text-3xl">
                  From Tang Poetry Passages to Zodiac &amp; Chinese Names
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('curriculum', 'poetry')}
                  className="bg-white px-4 py-2 text-xs font-semibold text-[#111110] hover:bg-[#C8281E] hover:text-white cursor-pointer transition-colors"
                >
                  Explore 16 Tang Poems
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('worksheets', 'culture')}
                  className="border border-white/60 bg-black/30 px-4 py-2 text-xs font-medium text-white backdrop-blur-xs hover:bg-white hover:text-[#111110] cursor-pointer transition-colors"
                >
                  Zodiac &amp; Name Studio
                </button>
              </div>
            </div>
          </div>

          {/* FAQ 2-Column Editorial Split */}
          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#5C5B57]">07. Questions</p>
              <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5B57]">
                Every capability — from 1,000-character PDF worksheets to sentence writing drills
                and unlimited HSK text checks — is immediately available with zero subscription barriers.
              </p>
            </div>

            <div className="divide-y divide-[#E2DFD7] border-t border-b border-[#E2DFD7] lg:col-span-8">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-[#111110]">{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#5C5B57] transition-transform ${
                          isOpen ? 'rotate-180 text-[#C8281E]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm leading-relaxed text-[#5C5B57]">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
