import { useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  PenLine,
  Play,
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

const STUDIO_TOOLS = [
  {
    index: '01',
    path: '/pinyin',
    title: 'Interactive Pinyin Chart',
    meta: '405 syllables · 4-tone audio',
    view: 'dictionary' as const,
    subTab: 'pinyin-chart',
  },
  {
    index: '02',
    path: '/tools/hanzi-sticker-match',
    title: 'Hanzi Sticker Match',
    meta: 'Visual recall · HSK 1–4',
    view: 'practice' as const,
    subTab: 'match',
  },
  {
    index: '03',
    path: '/poetry',
    title: 'Tang Poetry Library',
    meta: '16 classic poems · recitation',
    view: 'curriculum' as const,
    subTab: 'poetry',
  },
  {
    index: '04',
    path: '/traditional',
    title: 'Simplified ↔ Traditional',
    meta: '1,200+ pairs · stroke toggle',
    view: 'dictionary' as const,
    subTab: 'traditional',
  },
  {
    index: '05',
    path: '/worksheets/chinese-writing-paper',
    title: 'Blank Writing Paper',
    meta: 'Mi Zi Ge · Tian Zi Ge · A4',
    view: 'worksheets' as const,
    subTab: 'blank-paper',
  },
] as const;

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
    <div className="bg-white text-[#0B0B0A]">
      {/* ============================================================
          BAND 1: FULL-GRID 7/5 HERO & INTERACTIVE DRAFTING PLATE
         ============================================================ */}
      <section className="border-b border-[#E5E5E0]">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-[#E5E5E0]">
          {/* Left 7 Columns: Swiss Display Typography + Integrated Search + Flush Metrics */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="p-6 sm:p-10 lg:p-14">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8A84]">
                Stroke Order Atlas · Official HSK 3.0
              </p>

              <h1
                className="mt-5 font-editorial font-semibold text-[#0B0B0A]"
                style={{
                  fontSize: 'clamp(2.35rem, 4.1vw, 3.85rem)',
                  lineHeight: 1.04,
                  letterSpacing: '-0.036em',
                }}
              >
                Chinese characters, drawn in exact sequence.
              </h1>

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#555550]">
                Study canonical stroke trajectories, trace directly on Mi Zi Ge grids, print clean
                calligraphy sheets, and follow official HSK 3.0 and textbook curricula.
              </p>

              {/* Flush Search Field */}
              <div className="relative mt-8 max-w-xl">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex border border-[#0B0B0A] bg-white"
                >
                  <label htmlFor="hero-hanzi-search" className="sr-only">
                    Search Chinese character, pinyin, or English meaning
                  </label>
                  <div className="flex flex-1 items-center gap-3 px-4">
                    <Search className="h-4 w-4 shrink-0 text-[#8A8A84]" aria-hidden="true" />
                    <input
                      id="hero-hanzi-search"
                      type="text"
                      value={query}
                      onFocus={() => setSearchFocused(true)}
                      onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Look up a character (清, 汉), pinyin, or English..."
                      className="h-12 w-full bg-transparent text-sm text-[#0B0B0A] placeholder:text-[#8A8A84] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={!query.trim()}
                    className="bg-[#0B0B0A] px-6 text-xs font-semibold tracking-wide text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#D93025] disabled:cursor-not-allowed disabled:bg-[#8A8A84]"
                  >
                    Inspect
                  </button>
                </form>

                {searchFocused && suggestions.length > 0 && (
                  <div
                    role="listbox"
                    aria-label="Character search suggestions"
                    className="absolute right-0 left-0 z-30 border-x border-b border-[#0B0B0A] bg-white"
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
                        className="flex w-full items-center justify-between border-b border-[#E5E5E0] px-4 py-2.5 text-left last:border-b-0 hover:bg-[#F7F7F5] cursor-pointer"
                      >
                        <div className="flex items-baseline gap-3 min-w-0">
                          <span className="font-hanzi text-2xl text-[#0B0B0A]">{item.char}</span>
                          <span className="font-mono text-xs text-[#D93025]">{item.pinyin}</span>
                          <span className="truncate text-xs text-[#555550]">{item.meaning}</span>
                        </div>
                        <span className="ml-2 shrink-0 font-mono text-[11px] text-[#8A8A84] tabular-nums">
                          {item.hsk3 ? `HSK ${item.hsk3 === 7 ? '7–9' : item.hsk3}` : 'Atlas'}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-3.5 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs text-[#8A8A84]">
                  <span className="font-mono text-[11px]">Index:</span>
                  {['清', '汉', '国', '爱', '墨', '笔', '静'].map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => onOpenChar(ch)}
                      className="font-hanzi text-sm text-[#0B0B0A] underline decoration-[#CECEC7] underline-offset-4 hover:text-[#D93025] hover:decoration-[#D93025] cursor-pointer"
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Flush Bottom 3-Column Quantitative Metric Strip */}
            <div className="grid grid-cols-3 divide-x divide-[#E5E5E0] border-t border-[#E5E5E0]">
              <button
                type="button"
                onClick={() => onNavigate('dictionary', 'lookup')}
                className="group flex flex-col justify-start p-4 text-left transition-colors hover:bg-[#F7F7F5] sm:p-6 sm:px-8 cursor-pointer"
              >
                <div className="font-mono text-2xl font-medium text-[#0B0B0A] tabular-nums group-hover:text-[#D93025]">
                  9,574
                </div>
                <div className="mt-1 text-xs text-[#555550]">Animated Hanzi</div>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('curriculum', 'hsk')}
                className="group flex flex-col justify-start p-4 text-left transition-colors hover:bg-[#F7F7F5] sm:p-6 sm:px-8 cursor-pointer"
              >
                <div className="font-mono text-2xl font-medium text-[#0B0B0A] tabular-nums group-hover:text-[#D93025]">
                  11,000
                </div>
                <div className="mt-1 text-xs text-[#555550]">HSK 3.0 Words</div>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('curriculum', 'courses')}
                className="group flex flex-col justify-start p-4 text-left transition-colors hover:bg-[#F7F7F5] sm:p-6 sm:px-8 cursor-pointer"
              >
                <div className="font-mono text-2xl font-medium text-[#0B0B0A] tabular-nums group-hover:text-[#D93025]">
                  8
                </div>
                <div className="mt-1 text-xs text-[#555550]">Textbook Curricula</div>
              </button>
            </div>
          </div>

          {/* Right 5 Columns: The One Bright Focal Element — Live Drafting Plate */}
          <div className="drafting-surface flex flex-col justify-between border-t border-[#E5E5E0] lg:col-span-5 lg:border-t-0">
            {/* Specimen Header Cell */}
            <div className="flex items-stretch justify-between border-b border-[#E5E5E0] bg-white">
              <div className="px-6 py-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#D93025]">
                  Specimen · {heroEntry.pinyin}
                </div>
                <div className="mt-0.5 text-sm font-medium text-[#0B0B0A]">
                  {heroEntry.meaning}
                </div>
              </div>
              <div className="flex items-stretch divide-x divide-[#E5E5E0] border-l border-[#E5E5E0]">
                <button
                  type="button"
                  onClick={() => void speakMandarin(heroChar)}
                  aria-label={`Pronounce ${heroChar}`}
                  className="inline-flex w-12 items-center justify-center bg-white text-[#0B0B0A] hover:bg-[#F7F7F5] hover:text-[#D93025] cursor-pointer transition-colors"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChar(heroChar)}
                  className="inline-flex items-center gap-1.5 bg-white px-4 text-xs font-medium text-[#0B0B0A] whitespace-nowrap hover:bg-[#0B0B0A] hover:text-white cursor-pointer transition-colors"
                >
                  Sheet <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Center Interactive Mi Zi Ge Stage */}
            <div className="flex flex-1 flex-col items-center justify-center px-6 py-8">
              <HanziCanvas
                ref={heroCanvasRef}
                char={heroChar}
                size={268}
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

              <div className="mt-5 grid w-[268px] grid-cols-2 border border-[#0B0B0A] bg-white">
                <button
                  type="button"
                  onClick={() => {
                    setHeroMode('animate');
                    setHeroQuizDone(false);
                    setTimeout(() => heroCanvasRef.current?.animate(), 30);
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium cursor-pointer transition-colors ${
                    heroMode === 'animate'
                      ? 'bg-[#0B0B0A] text-white'
                      : 'bg-white text-[#0B0B0A] hover:bg-[#F7F7F5]'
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
                  className={`inline-flex items-center justify-center gap-1.5 border-l border-[#0B0B0A] py-2.5 text-xs font-medium cursor-pointer transition-colors ${
                    heroMode === 'quiz'
                      ? 'bg-[#D93025] text-white'
                      : 'bg-white text-[#0B0B0A] hover:bg-[#F7F7F5]'
                  }`}
                >
                  <PenLine className="h-3.5 w-3.5" /> Trace Here
                </button>
              </div>

              {heroMode === 'quiz' && (
                <p className="mt-2.5 font-mono text-[11px] text-[#555550]">
                  {heroQuizDone
                    ? `Completed “${heroChar}” (${heroMistakes ?? 0} mistakes).`
                    : 'Draw each stroke directly on the Mi Zi Ge grid.'}
                </p>
              )}
            </div>

            {/* Flush 6-Column Bottom Specimen Bar */}
            <div className="grid grid-cols-6 divide-x divide-[#E5E5E0] border-t border-[#E5E5E0] bg-white">
              {HERO_SPECIMENS.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => selectHeroChar(ch)}
                  aria-label={`Select specimen ${ch}`}
                  className={`flex h-12 items-center justify-center font-hanzi text-lg cursor-pointer transition-colors ${
                    heroChar === ch
                      ? 'bg-[#D93025] text-white'
                      : 'bg-white text-[#0B0B0A] hover:bg-[#F7F7F5]'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          BAND 2: 5-COLUMN FLUSH STUDIO TOOL MATRIX
         ============================================================ */}
      <section className="grid-band border-b border-[#E5E5E0]">
        <div className="grid grid-cols-1 divide-y divide-[#E5E5E0] sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
          {STUDIO_TOOLS.map((tool) => (
            <button
              key={tool.path}
              type="button"
              onClick={() => onNavigate(tool.view, tool.subTab)}
              className="group flex flex-col justify-between bg-white p-6 text-left transition-colors hover:bg-[#0B0B0A] hover:text-white cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#8A8A84] group-hover:text-white/60 tabular-nums">
                  {tool.index}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#8A8A84] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D93025]" />
              </div>
              <div className="mt-6">
                <div className="text-sm font-semibold">{tool.title}</div>
                <div className="mt-1 font-mono text-[11px] text-[#555550] group-hover:text-white/70">
                  {tool.meta}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ============================================================
          BAND 3: 8 CANONICAL STROKE RULES (4x2 FLUSH SPECIMEN MATRIX)
         ============================================================ */}
      <section className="grid-band border-b border-[#E5E5E0]">
        {/* Flush Section Header Strip */}
        <div className="grid grid-cols-1 border-b border-[#E5E5E0] lg:grid-cols-12 lg:divide-x lg:divide-[#E5E5E0]">
          <div className="p-6 sm:p-10 lg:col-span-7 lg:px-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8A84]">
              Canonical Sequence
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold sm:text-4xl">
              The 8 Basic Rules of Stroke Order
            </h2>
          </div>
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5 lg:px-12">
            <p className="text-sm leading-relaxed text-[#555550]">
              Consistent trajectory aligns hand velocity with square-frame proportion. Click any
              character below to replay its sequence or inspect its full breakdown.
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => onStartPracticeWithChars('二川十人月国小犬')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D93025] hover:underline cursor-pointer"
              >
                Drill all 8 rule specimens <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 4x2 Flush Specimen Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {STROKE_RULES.map((rule) => (
            <div
              key={rule.index}
              className="flex flex-col justify-between border-b border-[#E5E5E0] bg-white p-6 sm:border-r sm:max-lg:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(4n)]:border-r-0 lg:p-7"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-[#8A8A84]">
                  <span>Rule {rule.index}</span>
                  <span className="font-hanzi text-xs text-[#555550]">{rule.chineseName}</span>
                </div>
                <h3 className="mt-3 text-[15px] font-semibold text-[#0B0B0A]">{rule.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#555550]">{rule.description}</p>
              </div>

              <div className="mt-6 flex items-end justify-between gap-4 pt-2">
                <HanziCanvas
                  char={rule.char}
                  size={88}
                  mode="animate"
                  gridStyle="tianzige"
                  showOutline
                  highlightRadical={false}
                />
                <div className="text-right">
                  <div className="font-mono text-xs text-[#D93025]">{rule.pinyin}</div>
                  <div className="text-xs text-[#555550]">{rule.meaning}</div>
                  <button
                    type="button"
                    onClick={() => onOpenChar(rule.char)}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#0B0B0A] underline decoration-[#CECEC7] underline-offset-4 hover:text-[#D93025] cursor-pointer"
                  >
                    Inspect {rule.char}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 6-Column Flush Primitive Strip */}
        <div className="grid grid-cols-2 divide-x divide-y divide-[#E5E5E0] bg-[#F7F7F5] sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
          {BASIC_STROKES.map((st) => (
            <button
              key={st.name}
              type="button"
              onClick={() => onOpenChar(st.exampleChar)}
              className="group p-5 text-left transition-colors hover:bg-white cursor-pointer"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-hanzi text-2xl text-[#0B0B0A] group-hover:text-[#D93025]">
                  {st.chinese}
                </span>
                <span className="font-mono text-[11px] text-[#8A8A84]">{st.pinyin}</span>
              </div>
              <div className="mt-2 text-xs font-semibold text-[#0B0B0A]">{st.name}</div>
              <div className="mt-0.5 font-mono text-[11px] text-[#555550]">{st.direction}</div>
            </button>
          ))}
        </div>
      </section>

      {/* ============================================================
          BAND 4: STRUCTURAL ANATOMY TRIPTYCH & FULL-BLEED WORKSHEETS SPLIT
         ============================================================ */}
      <section className="grid-band border-b border-[#E5E5E0]">
        {/* Flush Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E0] p-6 sm:p-10 md:flex-row md:items-end lg:px-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8A84]">
              Structural Decomposition
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold sm:text-4xl">
              Learn Characters by Components
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('dictionary', 'radicals')}
            className="inline-flex items-center gap-2 border border-[#0B0B0A] bg-white px-5 py-2.5 text-xs font-semibold text-[#0B0B0A] hover:bg-[#0B0B0A] hover:text-white cursor-pointer transition-colors"
          >
            Browse 293 Radicals <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 3-Column Flush Triptych (氵 + 青 = 清) */}
        <div className="grid grid-cols-1 divide-y divide-[#E5E5E0] border-b border-[#E5E5E0] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {COMPONENT_FAMILIES.slice(0, 2).map((fam) => (
            <div key={fam.symbol} className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:p-10">
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="font-hanzi text-5xl text-[#D93025]">{fam.symbol}</span>
                  <span className="font-mono text-[11px] text-[#8A8A84]">
                    {fam.role} · {fam.pinyin}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-semibold text-[#0B0B0A]">{fam.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#555550]">{fam.description}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#E5E5E0] pt-5">
                {fam.members.map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => onOpenChar(ch)}
                    className="flex h-9 w-9 items-center justify-center border border-[#E5E5E0] bg-[#F7F7F5] font-hanzi text-base text-[#0B0B0A] hover:border-[#0B0B0A] hover:bg-white cursor-pointer transition-colors"
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="flex flex-col justify-between bg-[#F7F7F5] p-6 sm:p-8 lg:p-10">
            <div>
              <div className="flex items-baseline justify-between">
                <span className="font-hanzi text-5xl text-[#0B0B0A]">清</span>
                <span className="font-mono text-[11px] text-[#555550]">氵 + 青 = qīng</span>
              </div>
              <h3 className="mt-5 text-base font-semibold text-[#0B0B0A]">
                Break Before You Write
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#555550]">
                Separate the water semantic radical (氵) from the phonetic stem (青) first, then
                drill the 11-stroke character with permanent spatial recall.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5E5E0] pt-5">
              <button
                type="button"
                onClick={() => onOpenChar('清')}
                className="bg-[#0B0B0A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#D93025] cursor-pointer transition-colors"
              >
                Inspect 清
              </button>
              <button
                type="button"
                onClick={() => onNavigate('dictionary', 'compare')}
                className="text-xs font-medium text-[#0B0B0A] underline decoration-[#CECEC7] underline-offset-4 hover:text-[#D93025] cursor-pointer"
              >
                Compare 清 / 请 / 情 / 晴
              </button>
            </div>
          </div>
        </div>

        {/* Full-Bleed 6/6 Archival Worksheets Photography Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-[#E5E5E0]">
          <div className="flex flex-col justify-between bg-white p-6 sm:p-10 lg:col-span-6 lg:p-14">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D93025]">
                Printable Press · A4 &amp; US Letter
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-semibold sm:text-4xl">
                Archival Calligraphy Worksheets
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#555550]">
                Generate clean multi-page practice sheets for up to 1,000 characters or print blank
                Mi Zi Ge, Tian Zi Ge, and Hui Gong Ge grids with stroke-by-stroke headers and zero
                watermarks.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onGenerateWorksheetWithChars('永汉清国爱学习写字')}
                className="bg-[#0B0B0A] px-5 py-3 text-xs font-semibold text-white hover:bg-[#D93025] cursor-pointer transition-colors"
              >
                Open Worksheet Generator
              </button>
              <button
                type="button"
                onClick={() => onNavigate('worksheets', 'blank-paper')}
                className="border border-[#0B0B0A] bg-white px-5 py-3 text-xs font-semibold text-[#0B0B0A] hover:bg-[#F7F7F5] cursor-pointer transition-colors"
              >
                Blank Writing Paper
              </button>
            </div>
          </div>
          <div className="relative min-h-[280px] border-t border-[#E5E5E0] bg-[#EFEFED] lg:col-span-6 lg:border-t-0">
            {!imgErrors.worksheets ? (
              <img
                src={WORKSHEETS_IMG}
                alt="Archival white calligraphy grid paper sheets beside matte black fine-liner pen and steel ruler"
                referrerPolicy="no-referrer"
                onError={() => setImgErrors((p) => ({ ...p, worksheets: true }))}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center font-hanzi text-6xl text-[#8A8A84]">
                田字格
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================
          BAND 5: OFFICIAL HSK 3.0 MATRIX & 8 TEXTBOOK CURRICULA
         ============================================================ */}
      <section className="grid-band border-b border-[#E5E5E0]">
        {/* HSK 3.0 Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E0] p-6 sm:p-10 md:flex-row md:items-end lg:px-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8A84]">
              Official Implemented Standard · 11,000 Words
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold sm:text-4xl">
              HSK 3.0 Graded Vocabulary
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('curriculum', 'hsk')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B0B0A] hover:text-[#D93025] cursor-pointer"
          >
            Browse complete HSK 3.0 &amp; 2.0 lexicon <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 4x2 Flush HSK Band Matrix */}
        <div className="grid grid-cols-2 border-b border-[#E5E5E0] lg:grid-cols-4">
          {HSK_LEVEL_SUMMARIES.map((lvl) => (
            <button
              key={lvl.level}
              type="button"
              onClick={() => onOpenHskLevel(lvl.level)}
              className="group flex flex-col justify-between border-r border-b border-[#E5E5E0] max-lg:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(4n)]:border-r-0 bg-white p-6 text-left transition-colors hover:bg-[#F7F7F5] lg:p-7 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[#8A8A84]">{lvl.band}</span>
                <span className="font-mono text-xs text-[#D93025] tabular-nums">
                  {lvl.entries3.toLocaleString()} words
                </span>
              </div>
              <div className="mt-6">
                <div className="font-editorial text-2xl font-semibold text-[#0B0B0A] group-hover:text-[#D93025]">
                  {lvl.title}
                </div>
                <p className="mt-1 font-mono text-[11px] text-[#555550] tabular-nums">
                  {lvl.chars3.toLocaleString()} single chars · HSK 2.0:{' '}
                  {lvl.words2 ? `${lvl.words2.toLocaleString()} words` : 'Band 7–9 only'}
                </p>
              </div>
            </button>
          ))}

          <button
            type="button"
            onClick={() => onNavigate('worksheets', 'hsk-checker')}
            className="group flex flex-col justify-between border-b border-[#E5E5E0] bg-[#0B0B0A] p-6 text-left text-white transition-colors hover:bg-[#D93025] lg:p-7 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-white/60">Diagnostic</span>
              <ArrowUpRight className="h-4 w-4 text-white/70" />
            </div>
            <div className="mt-6">
              <div className="font-editorial text-2xl font-semibold">HSK Level Checker</div>
              <p className="mt-1 text-xs text-white/75">
                Paste any Chinese passage for instant band breakdown.
              </p>
            </div>
          </button>
        </div>

        {/* 8 Textbook Curricula Sub-Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E0] bg-[#F7F7F5] px-6 py-6 sm:px-10 md:flex-row md:items-center lg:px-14">
          <div>
            <h3 className="font-editorial text-2xl font-semibold text-[#0B0B0A]">
              8 Structured Textbook Curricula
            </h3>
            <p className="mt-0.5 text-xs text-[#555550]">
              Lesson-by-lesson companion wordlists aligned with university and HSK course books.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('curriculum', 'courses')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B0B0A] hover:text-[#D93025] cursor-pointer"
          >
            Open all 8 courses <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 4x2 Flush Textbook Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {TEXTBOOK_SERIES.map((course, idx) => (
            <button
              key={course.id}
              type="button"
              onClick={() => onOpenCourse(course.id)}
              className="group flex flex-col justify-between border-b border-[#E5E5E0] sm:border-r sm:max-lg:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(4n)]:border-r-0 bg-white p-6 text-left transition-colors hover:bg-[#F7F7F5] cursor-pointer"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#8A8A84] tabular-nums">
                    {String(idx + 1).padStart(2, '0')} · {course.edition}
                  </span>
                  <span className="font-hanzi text-xs text-[#555550]">{course.chineseTitle}</span>
                </div>
                <div className="mt-3 text-[15px] font-semibold text-[#0B0B0A] group-hover:text-[#D93025]">
                  {course.title}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#555550]">
                  {course.description}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#E5E5E0] pt-3 font-mono text-[11px] text-[#8A8A84]">
                <span>{course.volumes}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#8A8A84] transition-transform group-hover:translate-x-0.5 group-hover:text-[#D93025]" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ============================================================
          BAND 6: EDITORIAL ATELIER STUDY & FULL-GRID FAQ
         ============================================================ */}
      <section className="grid-band border-b border-[#E5E5E0]">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-[#E5E5E0]">
          {/* Left 6 Cols: Full-Bleed Brush & Tang Poetry Plate */}
          <div className="relative min-h-[340px] overflow-hidden bg-[#0B0B0A] lg:col-span-6">
            {!imgErrors.brush ? (
              <img
                src={BRUSH_STUDY_IMG}
                alt="Traditional Chinese brush calligraphy rendered in sumi ink on textured rice paper"
                referrerPolicy="no-referrer"
                onError={() => setImgErrors((p) => ({ ...p, brush: true }))}
                className="h-full w-full object-cover opacity-60"
              />
            ) : null}
            <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#0B0B0A]/90 via-[#0B0B0A]/35 to-transparent p-8 sm:p-12 text-white">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/75">
                Classical Anthology · Audio Recitation
              </p>
              <div>
                <h2 className="font-editorial text-3xl font-semibold sm:text-4xl">
                  Tang Poetry &amp; Passage Practice
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80">
                  Read 16 classic Tang poems with interactive ruby pinyin, Mandarin audio
                  recitation, and one-click handwriting drills.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('curriculum', 'poetry')}
                    className="bg-white px-5 py-2.5 text-xs font-semibold text-[#0B0B0A] hover:bg-[#D93025] hover:text-white cursor-pointer transition-colors"
                  >
                    Open Poetry Library
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('worksheets', 'culture')}
                    className="border border-white/60 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white hover:text-[#0B0B0A] cursor-pointer transition-colors"
                  >
                    Zodiac &amp; Name Studio
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right 6 Cols: Inkstone Discipline & 3 Core Principles */}
          <div className="flex flex-col justify-between bg-white lg:col-span-6">
            <div className="grid grid-cols-1 border-b border-[#E5E5E0] sm:grid-cols-12 sm:divide-x sm:divide-[#E5E5E0]">
              <div className="relative min-h-[200px] bg-[#EFEFED] sm:col-span-5">
                {!imgErrors.inkstone ? (
                  <img
                    src={INKSTONE_IMG}
                    alt="Carved black inkstone, bamboo calligraphy brush on porcelain rest, and cinnabar stone seal"
                    referrerPolicy="no-referrer"
                    onError={() => setImgErrors((p) => ({ ...p, inkstone: true }))}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center font-hanzi text-5xl text-[#8A8A84]">
                    笔墨
                  </div>
                )}
              </div>
              <div className="p-6 sm:col-span-7 sm:p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8A84]">
                  Active Recall &amp; Review
                </p>
                <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#0B0B0A]">
                  SRS Flashcards &amp; Audio Dictation
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#555550]">
                  Schedule character reviews with SM-2 spaced repetition, test blind recall through
                  audio dictation, and bookmark characters to your personal vault.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('practice', 'flashcards')}
                    className="bg-[#0B0B0A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#D93025] cursor-pointer"
                  >
                    SRS Flashcards
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('practice', 'dictation')}
                    className="border border-[#0B0B0A] px-4 py-2 text-xs font-semibold text-[#0B0B0A] hover:bg-[#F7F7F5] cursor-pointer"
                  >
                    Audio Dictation
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[#E5E5E0] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="p-6">
                <div className="font-mono text-[11px] text-[#D93025]">01</div>
                <div className="mt-2 text-sm font-semibold text-[#0B0B0A]">Muscle Memory</div>
                <p className="mt-1 text-xs leading-relaxed text-[#555550]">
                  Repeatable trajectories encode complex forms kinesthetically.
                </p>
              </div>
              <div className="p-6">
                <div className="font-mono text-[11px] text-[#D93025]">02</div>
                <div className="mt-2 text-sm font-semibold text-[#0B0B0A]">Square Balance</div>
                <p className="mt-1 text-xs leading-relaxed text-[#555550]">
                  Proper radical placement preserves natural calligraphic proportion.
                </p>
              </div>
              <div className="p-6">
                <div className="font-mono text-[11px] text-[#D93025]">03</div>
                <div className="mt-2 text-sm font-semibold text-[#0B0B0A]">Writing Velocity</div>
                <p className="mt-1 text-xs leading-relaxed text-[#555550]">
                  Standardized sequence minimizes pen travel for fluent recall.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          BAND 7: FLUSH 4/8 FREQUENTLY ASKED QUESTIONS
         ============================================================ */}
      <section className="grid-band bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-[#E5E5E0]">
          <div className="p-6 sm:p-10 lg:col-span-4 lg:p-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8A84]">
              Reference
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold">Questions &amp; Notes</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#555550]">
              How Zixing handles stroke data, HSK 3.0 standards, printable grids, and local study
              progress.
            </p>
          </div>

          <div className="divide-y divide-[#E5E5E0] border-t border-[#E5E5E0] lg:col-span-8 lg:border-t-0">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F7F7F5] sm:px-10 cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[#0B0B0A]">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#8A8A84] transition-transform ${
                        isOpen ? 'rotate-180 text-[#D93025]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="px-6 pb-6 text-sm leading-relaxed text-[#555550] sm:px-10">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
