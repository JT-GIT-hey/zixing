import { useEffect, useRef, useState } from 'react';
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
  FAQ_ITEMS,
  HSK_LEVEL_SUMMARIES,
  STROKE_RULES,
  TEXTBOOK_SERIES,
} from '../data/hanziCatalog';
import {
  getLoadedHskVocab,
  loadFullHskVocab,
  subscribeVocabReady,
  type HskVocabEntry,
} from '../utils/datasetLoader';
import { searchCatalog, searchVocabularyWords } from '../utils/hanziLogic';
import { speakMandarin } from '../utils/speech';
import { HanziCanvas, type HanziCanvasHandle } from './HanziCanvas';
import type { AppView } from './Header';

const CALLIGRAPHY_DESK_IMG = '/src/assets/images/zixing_calligraphy_desk_1797093383770.jpg';
const READING_GALLERY_IMG = '/src/assets/images/zixing_reading_gallery_1797093384073.jpg';

const HSK_HERO_SAMPLES: Record<
  number,
  {
    label: string;
    tier: string;
    char: string;
    word: string;
    pinyin: string;
    meaning: string;
    sampleSentence: string;
    sampleTranslation: string;
    wordsCount: number;
    cumulativePct: number;
    bandWords: { word: string; pinyin: string; meaning: string }[];
  }
> = {
  1: {
    label: 'HSK 1',
    tier: 'Elementary foundation',
    char: '学',
    word: '学习',
    pinyin: 'xué xí',
    meaning: 'to study, to learn',
    sampleSentence: '我每天学习汉语。',
    sampleTranslation: 'I study Chinese every day.',
    wordsCount: 300,
    cumulativePct: 8,
    bandWords: [
      { word: '你好', pinyin: 'nǐ hǎo', meaning: 'hello' },
      { word: '谢谢', pinyin: 'xiè xie', meaning: 'thank you' },
      { word: '朋友', pinyin: 'péng you', meaning: 'friend' },
    ],
  },
  2: {
    label: 'HSK 2',
    tier: 'Elementary fluency',
    char: '清',
    word: '清楚',
    pinyin: 'qīng chu',
    meaning: 'clear, distinct',
    sampleSentence: '这个词的意思很清楚。',
    sampleTranslation: 'The meaning of this word is very clear.',
    wordsCount: 200,
    cumulativePct: 16,
    bandWords: [
      { word: '准备', pinyin: 'zhǔn bèi', meaning: 'prepare' },
      { word: '帮助', pinyin: 'bāng zhù', meaning: 'help' },
      { word: '问题', pinyin: 'wèn tí', meaning: 'question' },
    ],
  },
  3: {
    label: 'HSK 3',
    tier: 'Lower intermediate',
    char: '环',
    word: '环境',
    pinyin: 'huán jìng',
    meaning: 'environment, surroundings',
    sampleSentence: '图书馆的学习环境很安静。',
    sampleTranslation: 'The study environment in the library is quiet.',
    wordsCount: 500,
    cumulativePct: 28,
    bandWords: [
      { word: '习惯', pinyin: 'xí guàn', meaning: 'habit' },
      { word: '决定', pinyin: 'jué dìng', meaning: 'decide' },
      { word: '选择', pinyin: 'xuǎn zé', meaning: 'choose' },
    ],
  },
  4: {
    label: 'HSK 4',
    tier: 'Intermediate core',
    char: '顺',
    word: '顺利',
    pinyin: 'shùn lì',
    meaning: 'smooth, successful',
    sampleSentence: '祝你这次考试一切顺利。',
    sampleTranslation: 'Wishing you every success on this exam.',
    wordsCount: 1000,
    cumulativePct: 44,
    bandWords: [
      { word: '经验', pinyin: 'jīng yàn', meaning: 'experience' },
      { word: '交流', pinyin: 'jiāo liú', meaning: 'exchange' },
      { word: '坚持', pinyin: 'jiān chí', meaning: 'persist' },
    ],
  },
  5: {
    label: 'HSK 5',
    tier: 'Upper intermediate',
    char: '墨',
    word: '水墨',
    pinyin: 'shuǐ mò',
    meaning: 'ink and wash, literary art',
    sampleSentence: '传统艺术讲究意境与留白。',
    sampleTranslation: 'Traditional art values mood and negative space.',
    wordsCount: 1600,
    cumulativePct: 62,
    bandWords: [
      { word: '传统', pinyin: 'chuán tǒng', meaning: 'tradition' },
      { word: '欣赏', pinyin: 'xīn shǎng', meaning: 'appreciate' },
      { word: '趋势', pinyin: 'qū shì', meaning: 'trend' },
    ],
  },
  6: {
    label: 'HSK 6',
    tier: 'Pre-advanced mastery',
    char: '雅',
    word: '优雅',
    pinyin: 'yōu yǎ',
    meaning: 'graceful, refined',
    sampleSentence: '她的表达准确而优雅。',
    sampleTranslation: 'Her expression is both precise and refined.',
    wordsCount: 1800,
    cumulativePct: 78,
    bandWords: [
      { word: '精准', pinyin: 'jīng zhǔn', meaning: 'precise' },
      { word: '格局', pinyin: 'gé jú', meaning: 'framework' },
      { word: '沉淀', pinyin: 'chén diàn', meaning: 'distill' },
    ],
  },
  7: {
    label: 'HSK 7-9',
    tier: 'Advanced academic',
    char: '永',
    word: '永恒',
    pinyin: 'yǒng héng',
    meaning: 'eternal, enduring',
    sampleSentence: '经典诗词传递着永恒的情感。',
    sampleTranslation: 'Classical poetry conveys enduring emotion.',
    wordsCount: 5600,
    cumulativePct: 100,
    bandWords: [
      { word: '典雅', pinyin: 'diǎn yǎ', meaning: 'refined' },
      { word: '蕴含', pinyin: 'yùn hán', meaning: 'contain' },
      { word: '意境', pinyin: 'yì jìng', meaning: 'artistic conception' },
    ],
  },
};

interface StudioHighlight {
  id: string;
  label: string;
  headline: string;
  summary: string;
  points: string[];
  specimenHanzi: string;
  specimenPinyin: string;
  specimenNote: string;
  ctaLabel: string;
  view: AppView;
  subTab: string;
}

const STUDIO_HIGHLIGHTS: StudioHighlight[] = [
  {
    id: 'speaking',
    label: 'Speaking and tones',
    headline: 'Hear your own tones and fix slips immediately',
    summary:
      'Record your Mandarin against native HSKK shadowing prompts, compare your waveform side by side, and sharpen your ear on minimal pairs.',
    points: [
      'Character-by-character speech diff flags exact matches, tone slips, and missed syllables.',
      'Practice all 20 two-syllable tone combinations with 5-level Chao pitch contours.',
      'Train your ear with a blind minimal-pair quiz covering pairs like 买 and 卖.',
    ],
    specimenHanzi: '声调',
    specimenPinyin: 'shēng diào',
    specimenNote: 'Tone sandhi, minimal pairs, and live mic shadowing',
    ctaLabel: 'Open speaking trainer',
    view: 'practice',
    subTab: 'speaking',
  },
  {
    id: 'grammar',
    label: 'Measures and complements',
    headline: 'Choose natural classifiers and verb endings by instinct',
    summary:
      'Stop defaulting to 个 or guessing resultative endings. Study 32 visual measure words and 20 verb complements with focused contextual drills.',
    points: [
      'Measure words organized by physical shape, containers, clothing, and abstract actions.',
      'All four verb-complement families: resultative, directional, potential, and degree.',
      '36 interactive HSK drills with instant explanations and saved mastery tracking.',
    ],
    specimenHanzi: '量词',
    specimenPinyin: 'liàng cí',
    specimenNote: '32 HSK classifiers and 20 core verb complements',
    ctaLabel: 'Open grammar lab',
    view: 'studio',
    subTab: 'measure-complements',
  },
  {
    id: 'mock-tests',
    label: 'HSK 3.0 mock exams',
    headline: 'Simulate official HSK 3.0 listening, reading, and writing',
    summary:
      'Build real exam stamina across 40 full-length mock tests aligned with the enforced HSK 3.0 syllabus, including 20 dedicated HSK 3 papers.',
    points: [
      '10 HSK 1 tests, 10 HSK 2 tests, and 20 HSK 3 tests with timed exam pacing.',
      'Native Mandarin listening audio, reading comprehension, and sentence reordering.',
      'Instant graded score reports with section breakdowns and answer explanations.',
    ],
    specimenHanzi: '模拟',
    specimenPinyin: 'mó nǐ',
    specimenNote: '40 full syllabus-enforced mock exams across HSK 1 to 3',
    ctaLabel: 'Start a mock exam',
    view: 'mock-tests',
    subTab: 'hsk-1',
  },
  {
    id: 'writing-srs',
    label: 'Stroke writing and SRS',
    headline: 'Lock characters into memory through active stroke recall',
    summary:
      'Trace canonical stroke trajectories across 9,574 animated characters, inspect 293 Kangxi radicals, and review due vocabulary with SM-2 intervals.',
    points: [
      'Guided Mi Zi Ge stroke tracing and blind recall quizzes for any pasted character queue.',
      'Multi-character word lookup supporting joined Pinyin like xihuan, Hanzi, and English.',
      '112 HSK grammar patterns and 700 graded readings with clickable vocabulary.',
    ],
    specimenHanzi: '笔顺',
    specimenPinyin: 'bǐ shùn',
    specimenNote: '9,574 animated characters, SM-2 flashcards, and audio dictation',
    ctaLabel: 'Open writing drill',
    view: 'practice',
    subTab: 'drill',
  },
];

interface HomeViewProps {
  onOpenChar: (char: string) => void;
  onOpenWord?: (word: string) => void;
  onNavigate: (view: AppView, subTab?: string) => void;
  onStartPracticeWithChars: (chars: string) => void;
  onGenerateWorksheetWithChars: (chars: string) => void;
  onOpenCourse: (seriesId: string) => void;
  onOpenHskLevel: (level: number) => void;
  savedCount?: number;
  srsReviewedCount?: number;
}

export function HomeView({
  onOpenChar,
  onOpenWord,
  onNavigate,
  onStartPracticeWithChars,
  onGenerateWorksheetWithChars,
  onOpenCourse,
  onOpenHskLevel,
  savedCount = 0,
  srsReviewedCount = 0,
}: HomeViewProps) {
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [previewBand, setPreviewBand] = useState<number>(1);
  const [canvasMode, setCanvasMode] = useState<'animate' | 'quiz'>('animate');
  const [activeStudioId, setActiveStudioId] = useState<string>(STUDIO_HIGHLIGHTS[0].id);
  const [showStrokeGuide, setShowStrokeGuide] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [fullVocab, setFullVocab] = useState<HskVocabEntry[] | null>(getLoadedHskVocab);
  const previewCanvasRef = useRef<HanziCanvasHandle>(null);

  useEffect(() => {
    const unsub = subscribeVocabReady(() => setFullVocab(getLoadedHskVocab()));
    if (!getLoadedHskVocab()) {
      void loadFullHskVocab().then(setFullVocab).catch(() => {});
    }
    return unsub;
  }, []);

  const activeSample = HSK_HERO_SAMPLES[previewBand] || HSK_HERO_SAMPLES[1];
  const activeStudio =
    STUDIO_HIGHLIGHTS.find((item) => item.id === activeStudioId) || STUDIO_HIGHLIGHTS[0];
  const wordSuggestions = query.trim() ? searchVocabularyWords(query, fullVocab, 4) : [];
  const charSuggestions = query.trim() ? searchCatalog(query).slice(0, 4) : [];
  const hasSuggestions = wordSuggestions.length > 0 || charSuggestions.length > 0;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (wordSuggestions.length > 0 && onOpenWord) {
      onOpenWord(wordSuggestions[0].simplified);
      setQuery('');
      setSearchFocused(false);
      return;
    }
    const matches = searchCatalog(query);
    if (matches.length > 0) {
      onOpenChar(matches[0].char);
      setQuery('');
      setSearchFocused(false);
    }
  };

  return (
    <div className="bg-[#F4F5F4] text-[#101418]">
      {/* ============================================================
          SECTION 1: CENTERED MONUMENTAL HEADLINE + WIDE INTERACTIVE STAGE
          Bleeds seamlessly to y = 0 behind borderless header
         ============================================================ */}
      <section className="hero-gallery-surface -mt-16 border-b border-[#DCE0DD] pt-24 pb-16 sm:pt-28 lg:pt-32 lg:pb-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          {/* Monumental Centered Opening Headline (with inline animated Hanzi specimen) */}
          <div className="mx-auto max-w-5xl text-center">
            <h1
              className="hero-rise font-editorial font-extrabold text-[#101418]"
              style={{
                fontSize: 'clamp(2.85rem, 6.2vw, 5.5rem)',
                lineHeight: 0.98,
                letterSpacing: '-0.04em',
              }}
            >
              Read, write, and speak{' '}
              <button
                type="button"
                onClick={() => void speakMandarin(activeSample.word)}
                aria-label={`Hear pronunciation of ${activeSample.word}`}
                className="mx-1 inline-flex h-[0.95em] w-[1.08em] translate-y-[0.06em] items-center justify-center border border-[#B83227]/35 bg-[#FDF2F1] align-baseline font-hanzi text-[0.72em] font-semibold text-[#B83227] hover:border-[#B83227] hover:bg-[#B83227] hover:text-white cursor-pointer"
              >
                {activeSample.char}
              </button>{' '}
              with real clarity.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#4B5563]">
              Master all nine HSK 3.0 levels through interactive stroke writing, live tone
              training, full mock exams, and spaced repetition.
            </p>

            {/* Single clear primary CTA */}
            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => onNavigate('mock-tests', 'hsk-1')}
                className="inline-flex items-center gap-2.5 rounded-sm bg-[#B83227] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap cursor-pointer hover:bg-[#96261D]"
              >
                Take HSK 3.0 mock tests <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Wide Interactive HSK 3.0 Studio Workbench visible above the fold */}
          <div className="mt-12 bg-[#101418] text-white">
            {/* Top Toolbar: Connected HSK 1-7-9 Band Switcher + Instant Word Search */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#232931] px-5 py-4 lg:flex-row lg:items-center lg:px-7">
              <div
                role="tablist"
                aria-label="Preview HSK level"
                className="grid w-full grid-cols-7 border border-[#2C333D] bg-[#161B21] sm:inline-flex sm:w-auto"
              >
                {[1, 2, 3, 4, 5, 6, 7].map((lvl) => {
                  const active = previewBand === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={lvl === 7 ? 'HSK 7-9' : `HSK ${lvl}`}
                      onClick={() => {
                        setPreviewBand(lvl);
                        setCanvasMode('animate');
                      }}
                      className={`whitespace-nowrap px-1.5 py-2 text-center text-sm font-semibold tabular-nums cursor-pointer sm:px-3.5 ${
                        active
                          ? 'bg-[#B83227] text-white'
                          : 'text-[#D1D5DB] hover:bg-[#222830] hover:text-white'
                      }`}
                    >
                      <span className="hidden sm:inline">HSK </span>
                      {lvl === 7 ? '7-9' : lvl}
                    </button>
                  );
                })}
              </div>

              {/* Instant Multi-Character Word & Hanzi Lookup */}
              <div className="relative w-full lg:w-96">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex items-center border border-[#2C333D] bg-[#161B21] focus-within:border-[#E26D62]"
                >
                  <label htmlFor="hero-hanzi-search" className="sr-only">
                    Search Chinese word, pinyin, or English meaning
                  </label>
                  <div className="flex flex-1 items-center gap-2.5 px-3.5">
                    <Search className="h-4 w-4 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
                    <input
                      id="hero-hanzi-search"
                      type="text"
                      value={query}
                      onFocus={() => setSearchFocused(true)}
                      onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search xihuan, 喜欢, or English..."
                      className="h-10 w-full bg-transparent text-sm text-white placeholder:text-[#9CA3AF] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={!query.trim()}
                    className="h-10 border-l border-[#2C333D] px-4 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#B83227] disabled:cursor-not-allowed disabled:text-[#6B7280]"
                  >
                    Look up
                  </button>
                </form>

                {searchFocused && hasSuggestions && (
                  <div
                    role="listbox"
                    aria-label="Word and character search suggestions"
                    className="absolute right-0 left-0 z-30 mt-1 border border-[#2C333D] bg-[#161B21] shadow-xl"
                  >
                    {wordSuggestions.map((w) => (
                      <button
                        key={`w-${w.simplified}`}
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          if (onOpenWord) onOpenWord(w.simplified);
                          else onOpenChar(w.chars[0] || w.simplified);
                          setQuery('');
                          setSearchFocused(false);
                        }}
                        className="flex w-full items-center justify-between border-b border-[#232931] px-4 py-2.5 text-left last:border-b-0 hover:bg-[#222830] cursor-pointer"
                      >
                        <div className="flex min-w-0 items-baseline gap-3">
                          <span className="font-hanzi text-base font-semibold text-white shrink-0">
                            {w.simplified}
                          </span>
                          <span className="text-sm text-[#E26D62] shrink-0">{w.pinyin}</span>
                          <span className="truncate text-sm text-[#D1D5DB]">{w.meaning}</span>
                        </div>
                        <span className="ml-2 shrink-0 text-sm text-[#9CA3AF] tabular-nums">
                          {w.hsk3 ? `HSK ${w.hsk3 === 7 ? '7-9' : w.hsk3}` : 'Word'}
                        </span>
                      </button>
                    ))}
                    {charSuggestions.map((item) => (
                      <button
                        key={`c-${item.char}`}
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          onOpenChar(item.char);
                          setQuery('');
                          setSearchFocused(false);
                        }}
                        className="flex w-full items-center justify-between border-b border-[#232931] px-4 py-2.5 text-left last:border-b-0 hover:bg-[#222830] cursor-pointer"
                      >
                        <div className="flex min-w-0 items-baseline gap-3">
                          <span className="font-hanzi text-base font-semibold text-white">
                            {item.char}
                          </span>
                          <span className="text-sm text-[#E26D62]">{item.pinyin}</span>
                          <span className="truncate text-sm text-[#D1D5DB]">{item.meaning}</span>
                        </div>
                        <span className="ml-2 shrink-0 text-sm text-[#9CA3AF] tabular-nums">
                          {item.hsk3 ? `HSK ${item.hsk3 === 7 ? '7-9' : item.hsk3}` : 'Char'}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Interactive Workbench Interior (3 clean architectural columns separated by hairlines) */}
            <div className="grid grid-cols-1 divide-y divide-[#232931] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              {/* Left 4 cols: Interactive Stroke Canvas + Animate/Trace segmented toggle */}
              <div className="flex flex-col items-center justify-center p-6 sm:p-8 lg:col-span-4">
                <HanziCanvas
                  ref={previewCanvasRef}
                  char={activeSample.char}
                  size={184}
                  mode={canvasMode}
                  gridStyle="mizige"
                  showOutline
                  highlightRadical
                  autoAnimate={canvasMode === 'animate'}
                  testId="hero-hanzi-canvas"
                />
                <div
                  role="tablist"
                  aria-label="Character canvas mode"
                  className="mt-4 grid w-[184px] grid-cols-2 border border-[#2C333D] bg-[#161B21]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={canvasMode === 'animate'}
                    onClick={() => {
                      setCanvasMode('animate');
                      setTimeout(() => previewCanvasRef.current?.animate(), 30);
                    }}
                    className={`inline-flex items-center justify-center gap-1.5 py-2 text-sm font-medium cursor-pointer ${
                      canvasMode === 'animate'
                        ? 'bg-[#B83227] text-white'
                        : 'text-[#D1D5DB] hover:bg-[#222830]'
                    }`}
                  >
                    <Play className="h-3.5 w-3.5" /> Animate
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={canvasMode === 'quiz'}
                    onClick={() => setCanvasMode('quiz')}
                    className={`inline-flex items-center justify-center gap-1.5 py-2 text-sm font-medium cursor-pointer ${
                      canvasMode === 'quiz'
                        ? 'bg-white text-[#101418]'
                        : 'text-[#D1D5DB] hover:bg-[#222830]'
                    }`}
                  >
                    <PenLine className="h-3.5 w-3.5" /> Trace
                  </button>
                </div>
              </div>

              {/* Center 5 cols: Featured Word, Meaning, Example Sentence & Actions */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-[#9CA3AF] tabular-nums">
                        {activeSample.tier} · {activeSample.wordsCount.toLocaleString()} words
                      </p>
                      <div className="mt-2 flex items-baseline gap-3">
                        <span className="font-hanzi text-4xl font-semibold text-white">
                          {activeSample.word}
                        </span>
                        <span className="text-base font-medium text-[#E26D62]">
                          {activeSample.pinyin}
                        </span>
                      </div>
                      <p className="mt-2 text-base text-[#D1D5DB]">{activeSample.meaning}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void speakMandarin(activeSample.word)}
                      aria-label={`Pronounce ${activeSample.word}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#2C333D] bg-[#161B21] text-white hover:border-[#B83227] hover:bg-[#B83227] cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-6 border-t border-[#232931] pt-5">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-hanzi text-lg leading-relaxed text-white">
                        {activeSample.sampleSentence}
                      </p>
                      <button
                        type="button"
                        onClick={() => void speakMandarin(activeSample.sampleSentence)}
                        aria-label="Play example sentence audio"
                        className="mt-1 shrink-0 text-[#9CA3AF] hover:text-[#E26D62] cursor-pointer"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#9CA3AF]">
                      {activeSample.sampleTranslation}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#232931] pt-4 text-sm">
                  <span className="text-[#9CA3AF] tabular-nums">
                    {savedCount} saved · {srsReviewedCount} SRS tracked
                  </span>
                  <div className="flex items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onOpenChar(activeSample.char)}
                      className="font-medium text-[#D1D5DB] hover:text-white cursor-pointer"
                    >
                      Inspect {activeSample.char}
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartPracticeWithChars(activeSample.word)}
                      className="font-semibold text-[#E26D62] hover:text-white cursor-pointer"
                    >
                      Practice band →
                    </button>
                  </div>
                </div>
              </div>

              {/* Right 3 cols: Band Vocabulary Audio Sampler */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-3">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#232931]">
                    <span className="text-sm font-semibold text-white">
                      {activeSample.label} sample words
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenHskLevel(previewBand)}
                      className="inline-flex items-center gap-1 text-sm text-[#9CA3AF] hover:text-white cursor-pointer"
                    >
                      All <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="divide-y divide-[#232931]">
                    {activeSample.bandWords.map((item) => (
                      <button
                        key={item.word}
                        type="button"
                        onClick={() => void speakMandarin(item.word)}
                        className="flex w-full items-center justify-between gap-3 py-3.5 text-left hover:text-[#E26D62] cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-hanzi text-lg font-medium text-white">
                              {item.word}
                            </span>
                            <span className="text-sm text-[#E26D62]">{item.pinyin}</span>
                          </div>
                          <p className="mt-0.5 truncate text-sm text-[#9CA3AF]">{item.meaning}</p>
                        </div>
                        <Volume2 className="h-4 w-4 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenHskLevel(previewBand)}
                  className="mt-4 flex items-center justify-between border-t border-[#232931] pt-4 text-sm font-semibold text-white hover:text-[#E26D62] cursor-pointer"
                >
                  <span>Browse full {activeSample.label} list</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: OFFICIAL HSK 3.0 PROFICIENCY LEDGER (WHITE GALLERY BAND)
         ============================================================ */}
      <section className="border-b border-[#DCE0DD] bg-white">
        <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-editorial text-[28px] leading-tight font-bold text-[#101418]">
              Climb every HSK 3.0 band at your own pace
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('curriculum', 'hsk')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B83227] hover:text-[#96261D] whitespace-nowrap cursor-pointer"
            >
              Browse complete lexicon <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 border-t border-l border-[#DCE0DD] sm:grid-cols-2 lg:grid-cols-4">
            {HSK_LEVEL_SUMMARIES.map((lvl) => {
              const pct = HSK_HERO_SAMPLES[lvl.level]?.cumulativePct ?? 20;
              return (
                <button
                  key={lvl.level}
                  type="button"
                  onClick={() => onOpenHskLevel(lvl.level)}
                  className="group flex flex-col justify-between border-r border-b border-[#DCE0DD] bg-white p-6 text-left hover:bg-[#F4F5F4] cursor-pointer"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2 text-sm">
                      <span className="text-[#4B5563]">{lvl.band}</span>
                      <span className="font-semibold text-[#B83227] tabular-nums">
                        {lvl.entries3.toLocaleString()} words
                      </span>
                    </div>

                    <h3 className="mt-3 font-editorial text-base font-bold text-[#101418] group-hover:text-[#B83227]">
                      {lvl.title}
                    </h3>

                    <p className="mt-2 text-sm text-[#4B5563] tabular-nums">
                      {lvl.chars3.toLocaleString()} characters · HSK 2.0:{' '}
                      {lvl.words2 ? `${lvl.words2.toLocaleString()} words` : 'Band 7-9 only'}
                    </p>
                  </div>

                  <div className="mt-6 h-[2px] w-full bg-[#ECEEEB]">
                    <div
                      className="h-full bg-[#101418] group-hover:bg-[#B83227]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              );
            })}

            {/* 8th Cell: Passage Level Checker in contrasting Sumi Ink */}
            <button
              type="button"
              onClick={() => onNavigate('worksheets', 'hsk-checker')}
              className="group flex flex-col justify-between border-r border-b border-[#101418] bg-[#101418] p-6 text-left text-white hover:bg-[#1B2128] cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between text-sm text-[#E26D62]">
                  <span>Passage diagnostic</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h3 className="mt-3 font-editorial text-base font-bold text-white">
                  HSK level checker
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D1D5DB]">
                  Paste any Chinese passage to classify every character by HSK 3.0 or 2.0 band.
                </p>
              </div>
              <span className="mt-6 text-sm font-semibold text-white group-hover:text-[#E26D62]">
                Analyze a passage →
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: ASYMMETRIC INTERACTIVE STUDIO SHOWCASE (LIMESTONE BAND)
         ============================================================ */}
      <section className="border-b border-[#DCE0DD] bg-[#F4F5F4]">
        <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <h2 className="max-w-2xl font-editorial text-[28px] leading-tight font-bold text-[#101418]">
            Practice speaking, grammar, and recall in one studio
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 5 cols: Hairline Vertical Tab Selector */}
            <div
              role="tablist"
              aria-label="Zixing study studios"
              className="flex flex-col self-start divide-y divide-[#DCE0DD] border-y border-[#DCE0DD] lg:col-span-5"
            >
              {STUDIO_HIGHLIGHTS.map((studio) => {
                const active = studio.id === activeStudio.id;
                return (
                  <button
                    key={studio.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveStudioId(studio.id)}
                    className={`flex items-center justify-between gap-4 py-5 text-left cursor-pointer ${
                      active
                        ? 'border-l-2 border-[#B83227] pl-4 text-[#101418]'
                        : 'pl-0 text-[#4B5563] hover:text-[#101418]'
                    }`}
                  >
                    <div>
                      <div
                        className={`text-base ${
                          active ? 'font-bold text-[#101418]' : 'font-medium text-[#4B5563]'
                        }`}
                      >
                        {studio.label}
                      </div>
                      <p className="mt-1 text-sm text-[#4B5563]">{studio.specimenNote}</p>
                    </div>
                    <span
                      className={`font-hanzi text-2xl shrink-0 ${
                        active ? 'text-[#B83227]' : 'text-[#9CA3AF]'
                      }`}
                      aria-hidden="true"
                    >
                      {studio.specimenHanzi}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right 7 cols: Active Studio Editorial Stage */}
            <div
              role="tabpanel"
              className="flex flex-col justify-between border border-[#DCE0DD] bg-white p-7 sm:p-10 lg:col-span-7"
            >
              <div>
                <div className="flex items-start justify-between gap-6 border-b border-[#ECEEEB] pb-6">
                  <div>
                    <h3 className="font-editorial text-[28px] leading-snug font-bold text-[#101418]">
                      {activeStudio.headline}
                    </h3>
                    <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[#4B5563]">
                      {activeStudio.summary}
                    </p>
                  </div>
                  <div className="hidden shrink-0 text-right sm:block">
                    <div className="font-hanzi text-4xl font-semibold text-[#B83227]">
                      {activeStudio.specimenHanzi}
                    </div>
                    <div className="mt-1 text-sm text-[#4B5563]">{activeStudio.specimenPinyin}</div>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 text-base leading-relaxed text-[#101418]">
                  {activeStudio.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3">
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#B83227]"
                        aria-hidden="true"
                      />
                      <span className="max-w-[62ch]">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#ECEEEB]">
                <button
                  type="button"
                  onClick={() => onNavigate(activeStudio.view, activeStudio.subTab)}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#101418] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B83227] cursor-pointer"
                >
                  {activeStudio.ctaLabel} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: ART-DIRECTED EDITORIAL SPREADS (SHEETS & POETRY)
         ============================================================ */}
      <section className="border-b border-[#DCE0DD] bg-white">
        <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          {/* Spread 1: Printable Calligraphy Sheets */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#ECEEEB] lg:col-span-7">
              {!imgErrors.desk ? (
                <img
                  src={CALLIGRAPHY_DESK_IMG}
                  alt="Cool limestone study desk with Chinese character grid sheet, black pen, and red cinnabar seal"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((p) => ({ ...p, desk: true }))}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center font-hanzi text-5xl text-[#9CA3AF]">
                  练习本
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <h2 className="font-editorial text-[28px] leading-tight font-bold text-[#101418]">
                Practice offline on crisp calligraphy sheets
              </h2>
              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#4B5563]">
                Generate watermark-free A4 or US Letter writing sheets for up to 1,000 characters
                with stroke-order headers, or print blank Mi Zi Ge and Tian Zi Ge practice paper.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onGenerateWorksheetWithChars('学习汉语中国朋友写字')}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#101418] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B83227] cursor-pointer"
                >
                  Open worksheet generator <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowStrokeGuide((prev) => !prev)}
                  className="text-sm font-semibold text-[#B83227] hover:underline cursor-pointer"
                >
                  {showStrokeGuide ? 'Hide stroke rules' : 'View 8 stroke order rules'}
                </button>
              </div>
            </div>
          </div>

          {/* On-demand 8 Stroke Order Rules Hairline Reference */}
          {showStrokeGuide && (
            <div className="mt-10 border-t border-[#DCE0DD] pt-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h3 className="font-editorial text-base font-bold text-[#101418]">
                    Eight core stroke order rules and six basic strokes
                  </h3>
                  <p className="mt-1 text-sm text-[#4B5563]">
                    Select any specimen to animate its stroke order in the dictionary.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onStartPracticeWithChars('二川十人月国小犬')}
                  className="text-sm font-semibold text-[#B83227] hover:underline whitespace-nowrap cursor-pointer"
                >
                  Drill all eight specimens →
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 border-t border-l border-[#DCE0DD] sm:grid-cols-2 lg:grid-cols-4">
                {STROKE_RULES.map((rule) => (
                  <button
                    key={rule.index}
                    type="button"
                    onClick={() => onOpenChar(rule.char)}
                    className="flex items-center justify-between gap-3 border-r border-b border-[#DCE0DD] bg-[#F4F5F4] p-4 text-left hover:bg-white cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#101418]">{rule.title}</div>
                      <div className="mt-0.5 text-sm text-[#4B5563]">
                        {rule.chineseName} · {rule.pinyin}
                      </div>
                    </div>
                    <span className="font-hanzi text-3xl font-medium text-[#B83227] shrink-0">
                      {rule.char}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 border-t border-l border-[#DCE0DD] sm:grid-cols-3 lg:grid-cols-6">
                {BASIC_STROKES.map((st) => (
                  <button
                    key={st.name}
                    type="button"
                    onClick={() => onOpenChar(st.exampleChar)}
                    className="border-r border-b border-[#DCE0DD] bg-white px-4 py-3 text-left hover:bg-[#F4F5F4] cursor-pointer"
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="font-hanzi text-lg font-medium text-[#101418]">
                        {st.chinese}
                      </span>
                      <span className="text-sm text-[#4B5563]">{st.pinyin}</span>
                    </div>
                    <div className="mt-1 text-sm text-[#4B5563]">{st.name}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Spread 2: Tang Poetry & Reading Gallery (Reversed Editorial Split) */}
          <div className="mt-16 grid grid-cols-1 items-center gap-10 border-t border-[#DCE0DD] pt-16 lg:grid-cols-12 lg:gap-14">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <h2 className="font-editorial text-[28px] leading-tight font-bold text-[#101418]">
                Read classic Tang poetry with native audio
              </h2>
              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#4B5563]">
                Explore 16 classic Tang poems with Pinyin annotations and native Mandarin
                recitations, alongside 700 graded stories scaled from HSK 1 through Band 7-9.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate('curriculum', 'poetry')}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#101418] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B83227] cursor-pointer"
                >
                  Browse poetry library <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('curriculum', 'reading')}
                  className="text-sm font-semibold text-[#4B5563] hover:text-[#101418] cursor-pointer"
                >
                  Graded readings →
                </button>
              </div>
            </div>

            <div className="order-1 aspect-[16/9] w-full overflow-hidden bg-[#ECEEEB] lg:order-2 lg:col-span-7">
              {!imgErrors.lounge ? (
                <img
                  src={READING_GALLERY_IMG}
                  alt="Sunlit East Asian stone architectural reading hall with dark timber shelves and open poetry book"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((p) => ({ ...p, lounge: true }))}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center font-hanzi text-5xl text-[#9CA3AF]">
                  唐诗
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: UNIVERSITY TEXTBOOK COMPANION INDEX (LIMESTONE BAND)
         ============================================================ */}
      <section className="border-b border-[#DCE0DD] bg-[#F4F5F4]">
        <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-editorial text-[28px] leading-tight font-bold text-[#101418]">
              Study alongside your university textbook
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('curriculum', 'courses')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B83227] hover:text-[#96261D] whitespace-nowrap cursor-pointer"
            >
              View all textbook courses <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 border-t border-l border-[#DCE0DD] bg-white md:grid-cols-2 lg:grid-cols-4">
            {TEXTBOOK_SERIES.map((course) => (
              <button
                key={course.id}
                type="button"
                onClick={() => onOpenCourse(course.id)}
                className="group flex flex-col justify-between border-r border-b border-[#DCE0DD] p-6 text-left hover:bg-[#F4F5F4] cursor-pointer"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 text-sm text-[#4B5563]">
                    <span>{course.edition}</span>
                    <span className="font-hanzi text-[#101418]">{course.chineseTitle}</span>
                  </div>
                  <h3 className="mt-3 font-editorial text-base font-bold text-[#101418] group-hover:text-[#B83227]">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {course.description}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#ECEEEB] pt-4 text-sm text-[#4B5563]">
                  <span>{course.volumes}</span>
                  <ArrowRight className="h-4 w-4 text-[#9CA3AF] transition-transform group-hover:translate-x-0.5 group-hover:text-[#B83227]" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 6: FREQUENTLY ASKED QUESTIONS (OPEN EDITORIAL SPLIT)
         ============================================================ */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-editorial text-[28px] leading-tight font-bold text-[#101418]">
                Common questions about studying with Zixing
              </h2>
              <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-[#4B5563]">
                How official HSK 3.0 vocabulary, textbook lessons, native audio, and local spaced
                repetition work together.
              </p>
            </div>

            <div className="divide-y divide-[#DCE0DD] border-y border-[#DCE0DD] lg:col-span-8">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                    >
                      <span className="text-base font-semibold text-[#101418]">{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#4B5563] transition-transform ${
                          isOpen ? 'rotate-180 text-[#B83227]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="max-w-[65ch] pb-5 text-base leading-relaxed text-[#4B5563]">
                        {item.a}
                      </p>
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
