import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Headphones,
  Languages,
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

const STUDY_DESK_IMG = '/src/assets/images/modern_hsk_study_desk_1795843961423.jpg';
const READING_LOUNGE_IMG = '/src/assets/images/modern_reading_lounge_1795843959944.jpg';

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
    tier: 'Elementary Foundation',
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
    tier: 'Elementary Fluency',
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
    tier: 'Lower Intermediate',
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
    tier: 'Intermediate Core',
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
    tier: 'Upper Intermediate',
    char: '墨',
    word: '水墨',
    pinyin: 'shuǐ mò',
    meaning: 'ink and wash, literary culture',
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
    tier: 'Pre-Advanced Mastery',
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
    label: 'HSK 7–9',
    tier: 'Advanced Academic',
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

const WORKSPACE_MODULES = [
  {
    icon: BookOpen,
    category: 'Grammar & Context',
    title: '112 HSK Grammar Patterns & 700 Readings',
    description:
      'Master all 112 HSK 1–9 sentence formulas with mistake guides and drills, then climb 100 progressively tougher stories per level with clickable vocabulary and narration.',
    primaryLabel: 'HSK Grammar',
    primaryView: 'curriculum' as const,
    primarySubTab: 'grammar',
    secondaryLabel: 'Graded Reading',
    secondaryView: 'curriculum' as const,
    secondarySubTab: 'reading',
  },
  {
    icon: Headphones,
    category: 'Voice & Active Recall',
    title: 'Speaking Tone Trainer, SRS & Dictation',
    description:
      'Record your Mandarin with live waveform feedback, tone-pair accuracy diffs, and blind ear quizzes, or review with SM-2 flashcards.',
    primaryLabel: 'Speaking & Tones',
    primaryView: 'practice' as const,
    primarySubTab: 'speaking',
    secondaryLabel: 'SRS Flashcards',
    secondaryView: 'practice' as const,
    secondarySubTab: 'flashcards',
  },
  {
    icon: PenLine,
    category: 'Character Studio',
    title: 'Interactive Writing & 9,574-Char Atlas',
    description:
      'Inspect canonical stroke trajectories, explore 293 Kangxi radicals, and trace characters directly on interactive Mi Zi Ge grids.',
    primaryLabel: 'Character Dictionary',
    primaryView: 'dictionary' as const,
    primarySubTab: 'lookup',
    secondaryLabel: 'Writing Drill',
    secondaryView: 'practice' as const,
    secondarySubTab: 'drill',
  },
  {
    icon: Languages,
    category: 'Precision Grammar & Print',
    title: 'Measure Words, Verb Complements & Sheets',
    description:
      'Drill 32 essential HSK measure words and 20 resultative/directional/potential verb complements, or print custom writing sheets.',
    primaryLabel: 'Measure & Complements',
    primaryView: 'studio' as const,
    primarySubTab: 'measure-complements',
    secondaryLabel: 'Worksheets',
    secondaryView: 'worksheets' as const,
    secondarySubTab: 'generator',
  },
] as const;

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
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      {/* ============================================================
          SECTION 1: SLEEK HSK 3.0 PLATFORM HERO & LIVE BAND EXPLORER
         ============================================================ */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left 7 Columns: Modern HSK Value Proposition + Search + Metrics */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-xs font-medium text-[#0F766E]">
                  Official HSK 3.0 Curriculum · Levels 1–9 · 8 University Textbook Tracks
                </p>

                <h1
                  className="mt-4 font-editorial font-bold text-[#0F172A]"
                  style={{
                    fontSize: 'clamp(2.25rem, 4vw, 3.6rem)',
                    lineHeight: 1.08,
                    letterSpacing: '-0.03em',
                  }}
                >
                  Structured Mandarin mastery for every HSK band.
                </h1>

                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
                  Build lasting vocabulary and character literacy across all 11,000 implemented HSK
                  3.0 words with spaced repetition, native Mandarin audio, interactive writing
                  drills, and printable study sheets.
                </p>

                {/* Sleek Unified Search Bar */}
                <div className="relative mt-7 max-w-xl">
                  <form
                    onSubmit={handleSearchSubmit}
                    className="flex items-center rounded-xl border border-slate-300 bg-white p-1.5 transition-all focus-within:border-[#0F766E] focus-within:ring-2 focus-within:ring-[#0F766E]/15"
                  >
                    <label htmlFor="hero-hanzi-search" className="sr-only">
                      Search Chinese character, pinyin, or English meaning
                    </label>
                    <div className="flex flex-1 items-center gap-2.5 px-3">
                      <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      <input
                        id="hero-hanzi-search"
                        type="text"
                        value={query}
                        onFocus={() => setSearchFocused(true)}
                        onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search words (xihuan, 喜欢), Hanzi, or English..."
                        className="h-10 w-full bg-transparent text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={!query.trim()}
                      className="rounded-lg bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#0F766E] disabled:cursor-not-allowed disabled:bg-slate-300"
                    >
                      Look Up
                    </button>
                  </form>

                  {searchFocused && hasSuggestions && (
                    <div
                      role="listbox"
                      aria-label="Word and character search suggestions"
                      className="absolute right-0 left-0 z-30 mt-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg"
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
                          className="flex w-full items-center justify-between border-b border-slate-100 px-4 py-2.5 text-left last:border-b-0 hover:bg-slate-50 cursor-pointer"
                        >
                          <div className="flex items-baseline gap-3 min-w-0">
                            <span className="font-hanzi text-lg font-medium text-[#0F172A] shrink-0">
                              {w.simplified}
                            </span>
                            <span className="font-mono text-xs text-[#0F766E] shrink-0">
                              {w.pinyin}
                            </span>
                            <span className="truncate text-xs text-slate-500">{w.meaning}</span>
                          </div>
                          <span className="ml-2 shrink-0 font-mono text-[11px] text-[#0F766E] tabular-nums">
                            {w.hsk3 ? `HSK ${w.hsk3 === 7 ? '7–9' : w.hsk3}` : 'Word'}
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
                          className="flex w-full items-center justify-between border-b border-slate-100 px-4 py-2.5 text-left last:border-b-0 hover:bg-slate-50 cursor-pointer"
                        >
                          <div className="flex items-baseline gap-3 min-w-0">
                            <span className="font-hanzi text-xl font-medium text-[#0F172A]">
                              {item.char}
                            </span>
                            <span className="font-mono text-xs text-[#0F766E]">{item.pinyin}</span>
                            <span className="truncate text-xs text-slate-500">{item.meaning}</span>
                          </div>
                          <span className="ml-2 shrink-0 font-mono text-[11px] text-slate-400 tabular-nums">
                            {item.hsk3 ? `HSK ${item.hsk3 === 7 ? '7–9' : item.hsk3}` : 'Char'}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Primary & Secondary Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('mock-tests', 'hsk-1')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap cursor-pointer transition-colors hover:bg-[#115E59]"
                  >
                    Take HSK 3.0 Mock Tests <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenHskLevel(previewBand)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] whitespace-nowrap cursor-pointer transition-colors hover:border-slate-400 hover:bg-slate-50"
                  >
                    Explore HSK Curriculum
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('practice', 'flashcards')}
                    className="px-2 py-2 text-sm font-semibold text-[#0F766E] whitespace-nowrap cursor-pointer transition-colors hover:text-[#115E59]"
                  >
                    SRS Review →
                  </button>
                </div>
              </div>

              {/* Clean Unboxed Quantitative Proof Row */}
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200 pt-7 sm:grid-cols-4">
                <div>
                  <div className="font-mono text-2xl font-semibold text-[#0F172A] tabular-nums">
                    11,000
                  </div>
                  <div className="mt-1 text-xs text-slate-500">HSK 3.0 Words</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-semibold text-[#0F172A] tabular-nums">
                    9,574
                  </div>
                  <div className="mt-1 text-xs text-slate-500">Animated Hanzi</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-semibold text-[#0F172A] tabular-nums">
                    8
                  </div>
                  <div className="mt-1 text-xs text-slate-500">Textbook Tracks</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-semibold text-[#0F172A] tabular-nums">
                    405
                  </div>
                  <div className="mt-1 text-xs text-slate-500">Pinyin Syllables</div>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Single Dominant Focal Anchor — Dark Slate Interactive HSK Band Studio */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#0F172A] p-6 text-white lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-medium text-[#2DD4BF]">
                      Live HSK Band Preview
                    </div>
                    <div className="mt-0.5 text-sm text-slate-300">
                      {activeSample.tier} · {activeSample.wordsCount.toLocaleString()} words
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenHskLevel(previewBand)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-[#2DD4BF] whitespace-nowrap cursor-pointer"
                  >
                    Full List <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Interactive HSK 1–7–9 Band Switcher */}
                <div
                  role="tablist"
                  aria-label="Preview HSK level"
                  className="mt-4 grid grid-cols-7 gap-1 rounded-xl bg-slate-800/80 p-1"
                >
                  {[1, 2, 3, 4, 5, 6, 7].map((lvl) => {
                    const active = previewBand === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setPreviewBand(lvl);
                          setCanvasMode('animate');
                        }}
                        className={`rounded-lg py-1.5 font-mono text-xs font-medium tabular-nums cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#0F766E] text-white'
                            : 'text-slate-400 hover:bg-slate-700/60 hover:text-white'
                        }`}
                      >
                        {lvl === 7 ? '7–9' : lvl}
                      </button>
                    );
                  })}
                </div>

                {/* Featured Band Word + Interactive Character Tile */}
                <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="flex shrink-0 flex-col items-center">
                    <HanziCanvas
                      ref={previewCanvasRef}
                      char={activeSample.char}
                      size={164}
                      mode={canvasMode}
                      gridStyle="mizige"
                      showOutline
                      highlightRadical
                      autoAnimate={canvasMode === 'animate'}
                      testId="hero-hanzi-canvas"
                    />
                    <div className="mt-2.5 grid w-[164px] grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setCanvasMode('animate');
                          setTimeout(() => previewCanvasRef.current?.animate(), 30);
                        }}
                        className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-medium cursor-pointer transition-colors ${
                          canvasMode === 'animate'
                            ? 'bg-[#0F766E] text-white'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        <Play className="h-3 w-3" /> Animate
                      </button>
                      <button
                        type="button"
                        onClick={() => setCanvasMode('quiz')}
                        className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-medium cursor-pointer transition-colors ${
                          canvasMode === 'quiz'
                            ? 'bg-white text-[#0F172A]'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        <PenLine className="h-3 w-3" /> Trace
                      </button>
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-hanzi text-3xl font-semibold text-white">
                        {activeSample.word}
                      </div>
                      <button
                        type="button"
                        onClick={() => void speakMandarin(activeSample.word)}
                        aria-label={`Pronounce ${activeSample.word}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-slate-200 hover:bg-[#0F766E] hover:text-white cursor-pointer transition-colors"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-1 font-mono text-xs text-[#2DD4BF]">
                      {activeSample.pinyin}
                    </div>
                    <p className="mt-1.5 text-sm text-slate-300">{activeSample.meaning}</p>

                    <div className="mt-4 border-t border-slate-800 pt-3">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-hanzi text-sm text-white">
                          {activeSample.sampleSentence}
                        </p>
                        <button
                          type="button"
                          onClick={() => void speakMandarin(activeSample.sampleSentence)}
                          aria-label="Play example sentence audio"
                          className="shrink-0 text-slate-400 hover:text-[#2DD4BF] cursor-pointer"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {activeSample.sampleTranslation}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3-Word Band Vocabulary Quick Sampler */}
                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-800 pt-4">
                  {activeSample.bandWords.map((item) => (
                    <button
                      key={item.word}
                      type="button"
                      onClick={() => void speakMandarin(item.word)}
                      className="rounded-xl border border-slate-800 bg-slate-800/50 px-3 py-2.5 text-left transition-colors hover:border-[#0F766E] hover:bg-slate-800 cursor-pointer"
                    >
                      <div className="flex items-baseline justify-between gap-1">
                        <span className="font-hanzi text-base font-medium text-white">
                          {item.word}
                        </span>
                        <Volume2 className="h-3 w-3 shrink-0 text-slate-500" aria-hidden="true" />
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-[#2DD4BF]">
                        {item.pinyin}
                      </div>
                      <div className="truncate text-[11px] text-slate-400">{item.meaning}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Bottom Real Local Progress + Direct Action */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
                <div className="font-mono text-[11px] text-slate-400 tabular-nums">
                  {savedCount} Vault saved · {srsReviewedCount} SRS tracked
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenChar(activeSample.char)}
                    className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 hover:text-white cursor-pointer"
                  >
                    Inspect {activeSample.char}
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartPracticeWithChars(activeSample.word)}
                    className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-[#2DD4BF] cursor-pointer"
                  >
                    Practice Band
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: OFFICIAL HSK 3.0 PROFICIENCY ROADMAP
         ============================================================ */}
      <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#0F766E]">
              Official Implemented Standard · 11,000 Graded Entries
            </p>
            <h2 className="mt-1.5 font-editorial text-2xl font-bold text-[#0F172A] sm:text-3xl">
              HSK 3.0 Proficiency Roadmap
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('mock-tests', 'hsk-1')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:text-[#115E59] whitespace-nowrap cursor-pointer"
            >
              40 HSK 3.0 Mock Tests <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('curriculum', 'hsk')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0F172A] whitespace-nowrap cursor-pointer"
            >
              Browse complete lexicon <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HSK_LEVEL_SUMMARIES.map((lvl) => {
            const pct = HSK_HERO_SAMPLES[lvl.level]?.cumulativePct ?? 20;
            return (
              <button
                key={lvl.level}
                type="button"
                onClick={() => onOpenHskLevel(lvl.level)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-all hover:border-[#0F766E] hover:shadow-sm cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500">{lvl.band}</span>
                    <span className="font-mono font-semibold text-[#0F766E] tabular-nums">
                      {lvl.entries3.toLocaleString()} words
                    </span>
                  </div>

                  <div className="mt-3 font-editorial text-xl font-bold text-[#0F172A] group-hover:text-[#0F766E]">
                    {lvl.title}
                  </div>

                  <p className="mt-1.5 font-mono text-[11px] text-slate-500 tabular-nums">
                    {lvl.chars3.toLocaleString()} single chars · HSK 2.0:{' '}
                    {lvl.words2 ? `${lvl.words2.toLocaleString()} words` : 'Band 7–9 only'}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#0F766E] transition-all group-hover:bg-[#0D9488]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}

          {/* 8th Card: Passage HSK Diagnostic Tool */}
          <button
            type="button"
            onClick={() => onNavigate('worksheets', 'hsk-checker')}
            className="group flex flex-col justify-between rounded-xl bg-[#0F172A] p-5 text-left text-white transition-colors hover:bg-[#1E293B] cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#2DD4BF]">Text Diagnostic</span>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2DD4BF]" />
              </div>
              <div className="mt-3 font-editorial text-xl font-bold text-white">
                HSK Level Checker
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                Paste any Chinese article or dialogue to classify every character by HSK 3.0 or 2.0
                band.
              </p>
            </div>
            <div className="mt-5 font-mono text-[11px] font-medium text-[#2DD4BF]">
              Analyze passage →
            </div>
          </button>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: FOUR INTEGRATED LEARNING WORKSPACES
         ============================================================ */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#0F766E]">Unified Learning Environment</p>
            <h2 className="mt-1.5 font-editorial text-2xl font-bold text-[#0F172A] sm:text-3xl">
              One platform for recall, phonetics, writing, and print
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {WORKSPACE_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-500">{mod.category}</span>
                      <Icon className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 font-editorial text-base font-bold text-[#0F172A]">
                      {mod.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {mod.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4">
                    <button
                      type="button"
                      onClick={() => onNavigate(mod.primaryView, mod.primarySubTab)}
                      className="text-xs font-semibold text-[#0F766E] hover:text-[#115E59] cursor-pointer"
                    >
                      {mod.primaryLabel} →
                    </button>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(mod.secondaryView, mod.secondarySubTab)}
                      className="text-xs font-medium text-slate-600 hover:text-[#0F172A] cursor-pointer"
                    >
                      {mod.secondaryLabel}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: 8 TEXTBOOK COMPANION CURRICULA
         ============================================================ */}
      <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#0F766E]">
              University &amp; Exam Companion Tracks
            </p>
            <h2 className="mt-1.5 font-editorial text-2xl font-bold text-[#0F172A] sm:text-3xl">
              8 Structured Textbook Curricula
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('curriculum', 'courses')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:text-[#115E59] whitespace-nowrap cursor-pointer"
          >
            View all courses &amp; lessons <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TEXTBOOK_SERIES.map((course, idx) => (
            <button
              key={course.id}
              type="button"
              onClick={() => onOpenCourse(course.id)}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-all hover:border-[#0F766E] hover:shadow-sm cursor-pointer"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 text-xs text-slate-500">
                  <span className="font-mono tabular-nums">
                    {String(idx + 1).padStart(2, '0')} · {course.edition}
                  </span>
                  <span className="font-hanzi text-slate-600">{course.chineseTitle}</span>
                </div>
                <h3 className="mt-2.5 font-editorial text-base font-bold text-[#0F172A] group-hover:text-[#0F766E]">
                  {course.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {course.description}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-500">
                <span>{course.volumes}</span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0F766E]" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ============================================================
          SECTION 5: MODERN STUDY DESK & READING LOUNGE (2-COL EDITORIAL SPLIT)
         ============================================================ */}
      <section className="mx-auto max-w-[1320px] px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: Printable Worksheets & Stroke Order Reference */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="relative aspect-[16/9] w-full bg-slate-100">
              {!imgErrors.desk ? (
                <img
                  src={STUDY_DESK_IMG}
                  alt="Modern language study desk with Chinese practice notebook, tablet, matte pen, and celadon teacup"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((p) => ({ ...p, desk: true }))}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-slate-100 font-hanzi text-5xl text-slate-300">
                  练习本
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="text-xs font-medium text-[#0F766E]">
                  Offline Study · A4 &amp; US Letter
                </p>
                <h3 className="mt-1.5 font-editorial text-2xl font-bold text-[#0F172A]">
                  Printable Worksheets &amp; Writing Fundamentals
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Print clean practice sheets for up to 1,000 characters with step-by-step headers,
                  download blank Mi Zi Ge or Tian Zi Ge paper, or review the 8 core stroke order
                  rules.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onGenerateWorksheetWithChars('学习汉语中国朋友写字')}
                  className="rounded-lg bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0F766E] cursor-pointer transition-colors"
                >
                  Open Worksheet Generator
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('worksheets', 'blank-paper')}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  Blank Paper
                </button>
                <button
                  type="button"
                  onClick={() => setShowStrokeGuide((prev) => !prev)}
                  className="text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
                >
                  {showStrokeGuide ? 'Hide 8 Stroke Rules' : 'Quick 8 Stroke Rules'}
                </button>
              </div>
            </div>
          </div>

          {/* Card 2: Tang Poetry Anthology & Reading Practice */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="relative aspect-[16/9] w-full bg-slate-100">
              {!imgErrors.lounge ? (
                <img
                  src={READING_LOUNGE_IMG}
                  alt="Sunlit modern architectural reading library with timber desks and quiet bookshelves"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((p) => ({ ...p, lounge: true }))}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-slate-100 font-hanzi text-5xl text-slate-300">
                  唐诗
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="text-xs font-medium text-[#0F766E]">
                  Reading &amp; Cultural Fluency · 16 Classic Poems
                </p>
                <h3 className="mt-1.5 font-editorial text-2xl font-bold text-[#0F172A]">
                  Tang Poetry Library &amp; Passage Practice
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Read classic Tang poems with ruby pinyin annotations, listen to native Mandarin
                  recitations, practice full passages character by character, and explore Chinese
                  zodiac and name tools.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('curriculum', 'poetry')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer transition-colors"
                >
                  <BookOpen className="h-3.5 w-3.5" /> Browse Poetry Library
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('practice', 'sentence')}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  Passage Writing
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('worksheets', 'culture')}
                  className="text-xs font-semibold text-slate-600 hover:text-[#0F172A] cursor-pointer"
                >
                  Zodiac &amp; Names
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Compact 8 Stroke Rules Reference Panel (on demand) */}
        {showStrokeGuide && (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-editorial text-lg font-bold text-[#0F172A]">
                  Quick Reference: 8 Core Stroke Order Rules &amp; 6 Primitives
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Click any specimen to inspect its animated stroke sequence in the dictionary.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartPracticeWithChars('二川十人月国小犬')}
                className="rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] whitespace-nowrap cursor-pointer"
              >
                Drill All 8 Specimens
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {STROKE_RULES.map((rule) => (
                <button
                  key={rule.index}
                  type="button"
                  onClick={() => onOpenChar(rule.char)}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-left hover:border-[#0F766E] hover:bg-white cursor-pointer transition-colors"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] text-slate-400">
                      {rule.index} · {rule.chineseName}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#0F172A]">{rule.title}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-[#0F766E]">
                      {rule.pinyin} · {rule.meaning}
                    </div>
                  </div>
                  <span className="font-hanzi text-3xl font-medium text-[#0F172A] shrink-0">
                    {rule.char}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {BASIC_STROKES.map((st) => (
                <button
                  key={st.name}
                  type="button"
                  onClick={() => onOpenChar(st.exampleChar)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-left hover:border-[#0F766E] cursor-pointer"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-hanzi text-lg font-medium text-[#0F172A]">
                      {st.chinese}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">{st.pinyin}</span>
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-700">{st.name}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ============================================================
          SECTION 6: PLATFORM FAQ
         ============================================================ */}
      <section className="mx-auto max-w-[1320px] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#0F766E]">Platform Guide</p>
            <h2 className="mt-1.5 font-editorial text-2xl font-bold text-[#0F172A]">
              Frequently Asked Questions
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              How Zixing structures official HSK 3.0 vocabulary, textbook lessons, audio
              pronunciation, and local SRS progress.
            </p>
          </div>

          <div className="divide-y divide-slate-200 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="first:pt-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[#0F172A]">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? 'rotate-180 text-[#0F766E]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-sm leading-relaxed text-slate-600">{item.a}</p>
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
