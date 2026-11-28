import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  PenLine,
  RotateCcw,
  Search,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  ACADEMIC_DOMAINS,
  CLASSICAL_PARTICLES,
  CLASSICAL_TEXTS,
  REGISTER_PAIRS,
  REGISTER_TRANSFORMATIONS,
  type AcademicDomainTrack,
} from '../data/classicalAcademicRegisterData';
import {
  CHINESE_IDIOMS,
  COLLOCATION_ITEMS,
  SYNONYM_COMPARISONS,
  type CollocationItem,
} from '../data/idiomsAndSynonymsData';
import { speakMandarin } from '../utils/speech';
import { WritingAssistantPanel } from './WritingAssistantPanel';

export type StudioSubTab =
  | 'idioms'
  | 'synonyms'
  | 'collocations'
  | 'classical'
  | 'academic'
  | 'register'
  | 'writing';

interface LanguageStudioViewProps {
  subTab: StudioSubTab;
  onSubTabChange: (tab: StudioSubTab) => void;
  onOpenChar: (char: string) => void;
  onOpenRadicals: () => void;
  onPracticePassage: (text: string) => void;
}

const STUDIO_TABS: { id: StudioSubTab; label: string; zh: string }[] = [
  { id: 'idioms', label: 'Idiom Explorer', zh: '成语' },
  { id: 'synonyms', label: 'Synonyms', zh: '近义词' },
  { id: 'collocations', label: 'Collocations', zh: '搭配' },
  { id: 'classical', label: 'Classical Chinese', zh: '文言文' },
  { id: 'academic', label: 'Academic Chinese', zh: '学术' },
  { id: 'register', label: 'Formal vs Informal', zh: '语体' },
  { id: 'writing', label: 'Writing Assistant', zh: '写作' },
];

export function LanguageStudioView({
  subTab,
  onSubTabChange,
  onOpenChar,
  onOpenRadicals,
  onPracticePassage,
}: LanguageStudioViewProps) {
  // 1. Idioms state
  const [idiomQuery, setIdiomQuery] = useState('');
  const [idiomTheme, setIdiomTheme] = useState<string>('All');
  const [selectedIdiomId, setSelectedIdiomId] = useState<string>(CHINESE_IDIOMS[0].id);

  // 2. Synonyms state
  const [synonymQuery, setSynonymQuery] = useState('');
  const [selectedSynonymId, setSelectedSynonymId] = useState<string>(SYNONYM_COMPARISONS[0].id);
  const [synQuizChoices, setSynQuizChoices] = useState<Record<string, number>>({});

  // 3. Collocations state
  const [collMode, setCollMode] = useState<'reference' | 'trainer'>('reference');
  const [collPatternFilter, setCollPatternFilter] = useState<string>('All');
  const [drillIndex, setDrillIndex] = useState<number>(0);
  const [drillPicked, setDrillPicked] = useState<string | null>(null);
  const [drillScore, setDrillScore] = useState<{ correct: number; total: number }>({
    correct: 0,
    total: 0,
  });

  // 4. Classical state
  const [selectedClassicalId, setSelectedClassicalId] = useState<string>(CLASSICAL_TEXTS[0].id);
  const [showModernVernacular, setShowModernVernacular] = useState<boolean>(true);
  const [showClassicalPinyin, setShowClassicalPinyin] = useState<boolean>(true);

  // 5. Academic state
  const [academicDomainId, setAcademicDomainId] = useState<AcademicDomainTrack['id']>('politics');
  const [academicQuery, setAcademicQuery] = useState<string>('');

  // 6. Formal vs Informal state
  const [registerCategory, setRegisterCategory] = useState<string>('All');
  const [selectedTransformId, setSelectedTransformId] = useState<string>(
    REGISTER_TRANSFORMATIONS[0].id
  );

  // Filtered Idioms
  const idiomThemes = useMemo(
    () => ['All', ...Array.from(new Set(CHINESE_IDIOMS.map((i) => i.theme)))],
    []
  );
  const filteredIdioms = useMemo(() => {
    const q = idiomQuery.trim().toLowerCase();
    return CHINESE_IDIOMS.filter((item) => {
      if (idiomTheme !== 'All' && item.theme !== idiomTheme) return false;
      if (!q) return true;
      return (
        item.idiom.includes(q) ||
        item.pinyin.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.literal.toLowerCase().includes(q)
      );
    });
  }, [idiomQuery, idiomTheme]);

  const activeIdiom =
    filteredIdioms.find((i) => i.id === selectedIdiomId) ||
    filteredIdioms[0] ||
    CHINESE_IDIOMS[0];

  // Filtered Synonyms
  const filteredSynonyms = useMemo(() => {
    const q = synonymQuery.trim().toLowerCase();
    if (!q) return SYNONYM_COMPARISONS;
    return SYNONYM_COMPARISONS.filter(
      (set) =>
        set.title.includes(q) ||
        set.summary.toLowerCase().includes(q) ||
        set.words.some(
          (w) => w.word.includes(q) || w.pinyin.toLowerCase().includes(q)
        )
    );
  }, [synonymQuery]);

  const activeSynonym =
    filteredSynonyms.find((s) => s.id === selectedSynonymId) ||
    filteredSynonyms[0] ||
    SYNONYM_COMPARISONS[0];

  // Filtered Collocations
  const collPatterns = ['All', 'Verb + Object', 'Adjective + Noun', 'Measure + Noun', 'Adverb + Verb'];
  const filteredCollocations = useMemo(
    () =>
      collPatternFilter === 'All'
        ? COLLOCATION_ITEMS
        : COLLOCATION_ITEMS.filter((c) => c.patternType === collPatternFilter),
    [collPatternFilter]
  );

  const currentDrill: CollocationItem = COLLOCATION_ITEMS[drillIndex % COLLOCATION_ITEMS.length];
  const drillOptions = useMemo(() => {
    const base = [currentDrill.correctAnswer, ...currentDrill.distractors];
    // Deterministic rotation based on drillIndex so answers aren't always first
    const shift = (drillIndex * 3 + 1) % base.length;
    return [...base.slice(shift), ...base.slice(0, shift)];
  }, [currentDrill, drillIndex]);

  const handleSelectDrillOption = (opt: string) => {
    if (drillPicked !== null) return;
    setDrillPicked(opt);
    setDrillScore((prev) => ({
      correct: prev.correct + (opt === currentDrill.correctAnswer ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  const handleNextDrill = () => {
    setDrillIndex((prev) => (prev + 1) % COLLOCATION_ITEMS.length);
    setDrillPicked(null);
  };

  // Active Classical Text
  const activeClassical =
    CLASSICAL_TEXTS.find((t) => t.id === selectedClassicalId) || CLASSICAL_TEXTS[0];

  // Active Academic Track
  const activeAcademicDomain =
    ACADEMIC_DOMAINS.find((d) => d.id === academicDomainId) || ACADEMIC_DOMAINS[0];
  const filteredAcademicTerms = useMemo(() => {
    const q = academicQuery.trim().toLowerCase();
    if (!q) return activeAcademicDomain.terms;
    return activeAcademicDomain.terms.filter(
      (t) =>
        t.term.includes(q) ||
        t.pinyin.toLowerCase().includes(q) ||
        t.english.toLowerCase().includes(q)
    );
  }, [activeAcademicDomain, academicQuery]);

  // Register filters
  const registerCategories = useMemo(
    () => ['All', ...Array.from(new Set(REGISTER_PAIRS.map((r) => r.category)))],
    []
  );
  const filteredRegisterPairs = useMemo(
    () =>
      registerCategory === 'All'
        ? REGISTER_PAIRS
        : REGISTER_PAIRS.filter((r) => r.category === registerCategory),
    [registerCategory]
  );
  const activeTransform =
    REGISTER_TRANSFORMATIONS.find((t) => t.id === selectedTransformId) ||
    REGISTER_TRANSFORMATIONS[0];

  return (
    <div className="bg-white">
      {/* Studio Workspace Header & Sub-Tab Bar */}
      <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 pt-5 sm:px-6">
        <div className="flex flex-col justify-between gap-3 pb-4 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
              Advanced Mandarin Studio
            </div>
            <h1 className="mt-0.5 font-editorial text-2xl font-bold tracking-tight text-[#0F172A]">
              Language Mastery &amp; Writing Studio
            </h1>
          </div>

          <button
            type="button"
            onClick={onOpenRadicals}
            className="inline-flex items-center gap-1.5 self-start rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#0F766E] hover:text-[#0F766E] sm:self-auto cursor-pointer"
          >
            Radical Dictionary (293) <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Sub-tab bar */}
        <div
          role="tablist"
          aria-label="Language Studio tools"
          className="flex gap-1 overflow-x-auto pb-0"
        >
          {STUDIO_TABS.map((tab) => {
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSubTabChange(tab.id)}
                className={`relative flex shrink-0 items-center gap-1.5 whitespace-nowrap px-3.5 py-2.5 text-xs font-medium cursor-pointer transition-colors ${
                  active
                    ? 'border-b-2 border-[#0F766E] font-semibold text-[#0F766E]'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <span>{tab.label}</span>
                <span className="font-hanzi text-[11px] opacity-75">{tab.zh}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ============================================================
          TAB 1: CHINESE IDIOM EXPLORER (成语)
         ============================================================ */}
      {subTab === 'idioms' && (
        <section className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left rail */}
          <div className="border-b border-[#E2E8F0] lg:col-span-4 lg:border-r lg:border-b-0">
            <div className="border-b border-[#E2E8F0] p-4">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <input
                  type="text"
                  value={idiomQuery}
                  onChange={(e) => setIdiomQuery(e.target.value)}
                  placeholder="Search Chengyu, pinyin, or meaning..."
                  className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2 pr-3 pl-9 text-xs text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0F766E] focus:bg-white focus:outline-none"
                />
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {idiomThemes.map((theme) => (
                  <button
                    key={theme}
                    type="button"
                    onClick={() => setIdiomTheme(theme)}
                    className={`rounded-md border px-2 py-1 text-[11px] font-medium cursor-pointer ${
                      idiomTheme === theme
                        ? 'border-[#0F766E] bg-[#0F766E] text-white'
                        : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#0F172A]'
                    }`}
                  >
                    {theme}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-h-[360px] divide-y divide-[#E2E8F0] overflow-y-auto lg:max-h-[760px]">
              {filteredIdioms.map((item, idx) => {
                const active = activeIdiom.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIdiomId(item.id)}
                    className={`flex w-full items-start justify-between gap-3 p-4 text-left cursor-pointer transition-colors ${
                      active ? 'bg-[#F0FDFA]' : 'bg-white hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-hanzi text-lg font-semibold text-[#0F172A]">
                          {item.idiom}
                        </span>
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-[#0F766E]">
                        {item.pinyin}
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-[#475569]">{item.literal}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-[#64748B]">
                      HSK {item.hskLevel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right detail */}
          <div className="p-5 sm:p-7 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E8F0] pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#0F766E]">
                  <span>{activeIdiom.theme}</span>
                  <span>·</span>
                  <span>HSK {activeIdiom.hskLevel}</span>
                  <span>·</span>
                  <span className="text-[#64748B]">{activeIdiom.source}</span>
                </div>
                <h2 className="mt-1.5 font-hanzi text-4xl font-bold tracking-wide text-[#0F172A]">
                  {activeIdiom.idiom}
                </h2>
                <div className="mt-1 font-mono text-sm text-[#0F766E]">{activeIdiom.pinyin}</div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void speakMandarin(activeIdiom.idiom)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F766E] px-3.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Pronounce
                </button>
                <button
                  type="button"
                  onClick={() => onPracticePassage(activeIdiom.idiom)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 text-xs font-medium text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                >
                  <PenLine className="h-3.5 w-3.5" /> Write Chengyu
                </button>
              </div>
            </div>

            {/* Character-by-character click tiles */}
            <div className="mt-5">
              <div className="text-xs font-semibold text-[#0F172A]">
                Inspect Characters in Dictionary
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {Array.from(activeIdiom.idiom).map((ch, idx) => (
                  <button
                    key={`${ch}-${idx}`}
                    type="button"
                    onClick={() => onOpenChar(ch)}
                    className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] font-hanzi text-2xl text-[#0F172A] hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer"
                    title={`Open ${ch} in Dictionary`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>

            {/* Literal vs Figurative Meaning */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                  Literal Meaning
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#0F172A]">{activeIdiom.literal}</p>
              </div>
              <div className="rounded-xl border border-[#CCFBF1] bg-[#F0FDFA] p-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#0F766E]">
                  Figurative Meaning
                </div>
                <p className="mt-1.5 text-sm text-[#0F172A]">{activeIdiom.meaning}</p>
              </div>
            </div>

            {/* Historical Origin Story */}
            <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs font-semibold text-[#0F172A]">
                Historical Origin ({activeIdiom.source})
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">{activeIdiom.origin}</p>
              <p className="mt-2.5 text-xs text-[#0F766E]">
                <span className="font-semibold">Usage Tip:</span> {activeIdiom.usageTip}
              </p>
            </div>

            {/* Authentic Examples */}
            <div className="mt-6">
              <h3 className="text-xs font-semibold text-[#0F172A]">Examples in Modern Context</h3>
              <div className="mt-3 space-y-3">
                {activeIdiom.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:flex-row sm:items-start"
                  >
                    <div>
                      <p className="font-hanzi text-base text-[#0F172A]">{ex.chinese}</p>
                      <p className="mt-0.5 font-mono text-xs text-[#0F766E]">{ex.pinyin}</p>
                      <p className="mt-1 text-xs text-[#475569]">{ex.english}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void speakMandarin(ex.chinese)}
                      className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-[#E2E8F0] bg-white px-2.5 text-xs font-medium text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5 text-[#0F766E]" /> Listen
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          TAB 2: SYNONYM COMPARISON (近义词辨析)
         ============================================================ */}
      {subTab === 'synonyms' && (
        <section className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left selector */}
          <div className="border-b border-[#E2E8F0] lg:col-span-4 lg:border-r lg:border-b-0">
            <div className="border-b border-[#E2E8F0] p-4">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <input
                  type="text"
                  value={synonymQuery}
                  onChange={(e) => setSynonymQuery(e.target.value)}
                  placeholder="Search synonyms (e.g. 觉得, 适合, 提高)..."
                  className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2 pr-3 pl-9 text-xs text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0F766E] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="max-h-[360px] divide-y divide-[#E2E8F0] overflow-y-auto lg:max-h-[760px]">
              {filteredSynonyms.map((set, idx) => {
                const active = activeSynonym.id === set.id;
                return (
                  <button
                    key={set.id}
                    type="button"
                    onClick={() => setSelectedSynonymId(set.id)}
                    className={`flex w-full items-start justify-between gap-2 p-4 text-left cursor-pointer transition-colors ${
                      active ? 'bg-[#F0FDFA]' : 'bg-white hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-hanzi text-base font-semibold text-[#0F172A]">
                          {set.title}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-[#475569]">{set.summary}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-[#0F766E]">
                      {set.hskLevel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right comparison detail */}
          <div className="p-5 sm:p-7 lg:col-span-8">
            <div className="border-b border-[#E2E8F0] pb-4">
              <div className="font-mono text-xs font-semibold text-[#0F766E]">
                {activeSynonym.hskLevel} · Nuance Comparison
              </div>
              <h2 className="mt-1 font-hanzi text-3xl font-bold text-[#0F172A]">
                {activeSynonym.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#334155]">{activeSynonym.summary}</p>
            </div>

            {/* Side-by-side word cards */}
            <div
              className={`mt-5 grid grid-cols-1 gap-4 ${
                activeSynonym.words.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
              }`}
            >
              {activeSynonym.words.map((w) => (
                <div
                  key={w.word}
                  className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <span className="font-hanzi text-2xl font-bold text-[#0F172A]">
                          {w.word}
                        </span>
                        <span className="ml-2 font-mono text-xs text-[#0F766E]">{w.pinyin}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => void speakMandarin(w.word)}
                        aria-label={`Pronounce ${w.word}`}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0F766E] cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-1.5 font-mono text-[11px] text-[#64748B]">{w.register}</div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#0F172A]">{w.coreNuance}</p>
                    <div className="mt-2.5 rounded-md bg-white px-2.5 py-1.5 font-mono text-[11px] text-[#334155]">
                      {w.grammarRule}
                    </div>
                  </div>

                  <div className="mt-4 border-t border-[#E2E8F0] pt-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-hanzi text-sm text-[#0F172A]">{w.example}</p>
                      <button
                        type="button"
                        onClick={() => void speakMandarin(w.example)}
                        aria-label={`Listen to ${w.word} example`}
                        className="shrink-0 text-[#0F766E] hover:text-[#0F172A] cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-[#64748B]">{w.examplePinyin}</p>
                    <p className="mt-0.5 text-xs text-[#475569]">{w.exampleEnglish}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Common Learner Mistake */}
            <div className="mt-6 rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs font-semibold text-[#0F172A]">Common Learner Pitfall</div>
              <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg bg-rose-50/70 p-3">
                  <div className="font-mono text-[11px] font-semibold text-rose-700">AVOID</div>
                  <p className="mt-1 font-hanzi text-sm text-rose-900">
                    {activeSynonym.commonMistake.wrong}
                  </p>
                </div>
                <div className="rounded-lg bg-[#F0FDFA] p-3">
                  <div className="font-mono text-[11px] font-semibold text-[#0F766E]">NATURAL</div>
                  <p className="mt-1 font-hanzi text-sm text-[#0F172A]">
                    {activeSynonym.commonMistake.right}
                  </p>
                </div>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#475569]">
                {activeSynonym.commonMistake.why}
              </p>
            </div>

            {/* Quick Check Interactive Quiz */}
            <div className="mt-6 border-t border-[#E2E8F0] pt-5">
              <h3 className="text-xs font-semibold text-[#0F172A]">Quick Check</h3>
              <div className="mt-3 space-y-4">
                {activeSynonym.quiz.map((q, qIdx) => {
                  const key = `${activeSynonym.id}-${qIdx}`;
                  const chosen = synQuizChoices[key];
                  const answered = chosen !== undefined;
                  const isCorrect = chosen === q.answerIndex;
                  return (
                    <div
                      key={key}
                      className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                    >
                      <p className="font-hanzi text-base text-[#0F172A]">{q.prompt}</p>
                      <p className="mt-0.5 text-xs text-[#64748B]">{q.english}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {q.options.map((opt, optIdx) => {
                          let cls =
                            'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0F766E]';
                          if (answered && optIdx === q.answerIndex) {
                            cls = 'border-[#0F766E] bg-[#0F766E] text-white';
                          } else if (answered && chosen === optIdx && !isCorrect) {
                            cls = 'border-rose-500 bg-rose-50 text-rose-700';
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setSynQuizChoices((prev) => ({ ...prev, [key]: optIdx }))
                              }
                              className={`rounded-lg border px-4 py-1.5 font-hanzi text-sm font-medium cursor-pointer transition-colors ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div
                          className={`mt-3 flex items-start gap-2 text-xs ${
                            isCorrect ? 'text-[#0F766E]' : 'text-rose-700'
                          }`}
                        >
                          {isCorrect ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                          ) : (
                            <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          )}
                          <span>{q.explanation}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          TAB 3: COLLOCATION TRAINER (词语搭配)
         ============================================================ */}
      {subTab === 'collocations' && (
        <section className="p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
                Collocation Trainer <span className="font-hanzi text-[#0F766E]">词语搭配</span>
              </h2>
              <p className="mt-1 text-xs text-[#475569]">
                Master the natural word partnerships native Mandarin speakers expect—and avoid
                literal English-to-Chinese traps.
              </p>
            </div>

            <div
              role="group"
              aria-label="Collocation mode"
              className="inline-flex shrink-0 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1"
            >
              <button
                type="button"
                onClick={() => setCollMode('reference')}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                  collMode === 'reference'
                    ? 'bg-[#0F172A] text-white'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Reference ({COLLOCATION_ITEMS.length})
              </button>
              <button
                type="button"
                onClick={() => setCollMode('trainer')}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                  collMode === 'trainer'
                    ? 'bg-[#0F766E] text-white'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Interactive Quiz
              </button>
            </div>
          </div>

          {collMode === 'reference' ? (
            <div className="mt-5">
              <div className="flex flex-wrap gap-1.5">
                {collPatterns.map((pat) => (
                  <button
                    key={pat}
                    type="button"
                    onClick={() => setCollPatternFilter(pat)}
                    className={`rounded-md border px-3 py-1 text-xs font-medium cursor-pointer ${
                      collPatternFilter === pat
                        ? 'border-[#0F766E] bg-[#0F766E] text-white'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#0F172A]'
                    }`}
                  >
                    {pat}
                  </button>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {filteredCollocations.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-mono text-[11px] text-[#64748B]">
                            {item.patternType} · HSK {item.hskLevel}
                          </div>
                          <div className="mt-1 flex items-center gap-1.5 font-hanzi text-2xl font-bold text-[#0F172A]">
                            <span className="text-[#0F766E]">{item.partnerA}</span>
                            <span className="text-sm font-normal text-[#94A3B8]">+</span>
                            <span>{item.partnerB}</span>
                          </div>
                          <div className="font-mono text-xs text-[#0F766E]">{item.pinyin}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => void speakMandarin(item.pair)}
                          aria-label={`Pronounce ${item.pair}`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0F766E] cursor-pointer"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <p className="mt-2 text-xs font-medium text-[#0F172A]">{item.meaning}</p>
                      <p className="mt-1 text-[11px] text-rose-700">{item.commonTrap}</p>
                    </div>

                    <div className="mt-3 border-t border-[#E2E8F0] pt-3">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-hanzi text-sm text-[#0F172A]">{item.example}</p>
                        <button
                          type="button"
                          onClick={() => void speakMandarin(item.example)}
                          aria-label={`Listen to ${item.pair} example`}
                          className="shrink-0 text-[#0F766E] hover:text-[#0F172A] cursor-pointer"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs text-[#475569]">{item.exampleEnglish}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mx-auto mt-6 max-w-2xl rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-semibold text-[#0F766E]">
                  Question {String((drillIndex % COLLOCATION_ITEMS.length) + 1).padStart(2, '0')} /{' '}
                  {COLLOCATION_ITEMS.length} · {currentDrill.patternType}
                </span>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[#475569] tabular-nums">
                    Score: {drillScore.correct}/{drillScore.total}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setDrillIndex(0);
                      setDrillPicked(null);
                      setDrillScore({ correct: 0, total: 0 });
                    }}
                    className="inline-flex items-center gap-1 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" /> Reset
                  </button>
                </div>
              </div>

              <p className="mt-5 font-hanzi text-2xl leading-relaxed text-[#0F172A]">
                {currentDrill.drillPrompt}
              </p>
              <p className="mt-1.5 text-xs text-[#64748B]">
                Choose the natural Mandarin collocation partner for{' '}
                <span className="font-hanzi font-semibold text-[#0F172A]">
                  {currentDrill.partnerB}
                </span>{' '}
                ({currentDrill.meaning})
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {drillOptions.map((opt) => {
                  let style =
                    'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0F766E]';
                  if (drillPicked !== null) {
                    if (opt === currentDrill.correctAnswer) {
                      style = 'border-[#0F766E] bg-[#0F766E] text-white';
                    } else if (opt === drillPicked) {
                      style = 'border-rose-500 bg-rose-50 text-rose-700';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectDrillOption(opt)}
                      className={`rounded-xl border px-4 py-3 font-hanzi text-lg font-medium cursor-pointer transition-colors ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {drillPicked !== null && (
                <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-white p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex items-center gap-2 text-sm font-semibold ${
                        drillPicked === currentDrill.correctAnswer
                          ? 'text-[#0F766E]'
                          : 'text-rose-700'
                      }`}
                    >
                      {drillPicked === currentDrill.correctAnswer ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <XCircle className="h-4 w-4" />
                      )}
                      <span>
                        Natural Collocation: {currentDrill.pair} ({currentDrill.pinyin})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        void speakMandarin(
                          currentDrill.drillPrompt.replace('____', currentDrill.correctAnswer)
                        )
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#0F766E] cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5" /> Listen
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-[#475569]">{currentDrill.commonTrap}</p>
                  <button
                    type="button"
                    onClick={handleNextDrill}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] cursor-pointer"
                  >
                    Next Collocation <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* ============================================================
          TAB 4: CLASSICAL CHINESE INTRODUCTION (文言文入门)
         ============================================================ */}
      {subTab === 'classical' && (
        <section className="p-5 sm:p-6">
          {/* Core Classical Particles Cheat Sheet */}
          <div className="border-b border-[#E2E8F0] pb-6">
            <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
              Essential Classical Function Words <span className="font-hanzi text-[#0F766E]">文言虚词</span>
            </h2>
            <p className="mt-1 text-xs text-[#475569]">
              Mastering these eight classical particles unlocks over 70% of literary Chinese
              structures still echoed in modern idioms and formal prose.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {CLASSICAL_PARTICLES.map((p) => (
                <div
                  key={p.char}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenChar(p.char)}
                        className="font-hanzi text-2xl font-bold text-[#0F766E] hover:underline cursor-pointer"
                      >
                        {p.char}
                      </button>
                      <span className="font-mono text-xs text-[#64748B]">{p.pinyin}</span>
                    </div>
                    <span className="font-hanzi text-xs font-medium text-[#0F172A]">
                      ≈ {p.modernEquivalent}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#334155]">{p.coreRole}</p>
                  <div className="mt-2.5 border-t border-[#E2E8F0] pt-2">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-hanzi text-xs font-medium text-[#0F172A]">
                        {p.classicalExample}
                      </span>
                      <button
                        type="button"
                        onClick={() => void speakMandarin(p.classicalExample)}
                        aria-label={`Listen to ${p.char} classical example`}
                        className="shrink-0 text-[#0F766E] cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#64748B]">{p.english}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Curated Classical Passages Side-by-Side Reader */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-4">
              <div className="text-xs font-semibold text-[#0F172A]">Guided Classical Readings</div>
              {CLASSICAL_TEXTS.map((txt, idx) => {
                const active = activeClassical.id === txt.id;
                return (
                  <button
                    key={txt.id}
                    type="button"
                    onClick={() => setSelectedClassicalId(txt.id)}
                    className={`w-full rounded-xl border p-3.5 text-left cursor-pointer transition-colors ${
                      active
                        ? 'border-[#0F766E] bg-[#F0FDFA]'
                        : 'border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-[#64748B]">
                        {String(idx + 1).padStart(2, '0')} · {txt.difficulty}
                      </span>
                      <span className="text-[11px] text-[#0F766E]">{txt.era}</span>
                    </div>
                    <div className="mt-1 font-hanzi text-base font-semibold text-[#0F172A]">
                      {txt.title}
                    </div>
                    <div className="mt-0.5 text-xs text-[#475569]">{txt.theme}</div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 lg:col-span-8">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                <div>
                  <div className="font-mono text-xs text-[#0F766E]">
                    {activeClassical.source} · {activeClassical.era}
                  </div>
                  <h3 className="mt-1 font-hanzi text-2xl font-bold text-[#0F172A]">
                    {activeClassical.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                    {activeClassical.background}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowClassicalPinyin((v) => !v)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium cursor-pointer ${
                      showClassicalPinyin
                        ? 'border-[#0F766E] bg-[#0F766E] text-white'
                        : 'border-[#E2E8F0] bg-white text-[#475569]'
                    }`}
                  >
                    Pinyin
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModernVernacular((v) => !v)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium cursor-pointer ${
                      showModernVernacular
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-[#E2E8F0] bg-white text-[#475569]'
                    }`}
                  >
                    Modern 白话文
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      void speakMandarin(activeClassical.lines.map((l) => l.classical).join(''))
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-medium text-[#0F172A] hover:border-[#0F766E] cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-[#0F766E]" /> Recite All
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {activeClassical.lines.map((line, idx) => (
                  <div key={idx} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-hanzi text-lg font-medium text-[#0F172A]">
                        {line.classical}
                      </p>
                      <button
                        type="button"
                        onClick={() => void speakMandarin(line.classical)}
                        aria-label={`Recite classical line ${idx + 1}`}
                        className="shrink-0 text-[#0F766E] hover:text-[#0F172A] cursor-pointer"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                    {showClassicalPinyin && (
                      <p className="mt-1 font-mono text-xs text-[#0F766E]">{line.pinyin}</p>
                    )}
                    {showModernVernacular && (
                      <p className="mt-2 font-hanzi text-xs text-[#334155]">
                        <span className="font-semibold text-[#0F172A]">白话：</span>
                        {line.modern}
                      </p>
                    )}
                    <p className="mt-1 text-xs text-[#475569]">{line.english}</p>
                  </div>
                ))}
              </div>

              {/* Key Classical Word Glosses */}
              <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                <div className="text-xs font-semibold text-[#0F172A]">Key Classical Glosses</div>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activeClassical.keyGlosses.map((g) => (
                    <div
                      key={g.word}
                      className="flex items-baseline gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs"
                    >
                      <span className="font-hanzi text-base font-bold text-[#0F766E]">
                        {g.word}
                      </span>
                      <span className="font-mono text-[11px] text-[#64748B]">{g.pinyin}</span>
                      <span className="text-[#334155]">{g.modernMeaning}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          TAB 5: ACADEMIC CHINESE (学术汉语)
         ============================================================ */}
      {subTab === 'academic' && (
        <section className="p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-5 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
                Academic Chinese <span className="font-hanzi text-[#0F766E]">学术汉语</span>
              </h2>
              <p className="mt-1 text-xs text-[#475569]">
                Specialized HSK 6–9 vocabulary, collocations, and reusable sentence frames for
                politics, economics, international relations, and academic research.
              </p>
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="text"
                value={academicQuery}
                onChange={(e) => setAcademicQuery(e.target.value)}
                placeholder="Filter terms in this discipline..."
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2 pr-3 pl-9 text-xs text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0F766E] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* 4 Domain Track Tabs */}
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {ACADEMIC_DOMAINS.map((domain) => {
              const active = domain.id === activeAcademicDomain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => {
                    setAcademicDomainId(domain.id);
                    setAcademicQuery('');
                  }}
                  className={`rounded-xl border p-3.5 text-left cursor-pointer transition-colors ${
                    active
                      ? 'border-[#0F766E] bg-[#F0FDFA]'
                      : 'border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-[#0F172A]">{domain.label}</span>
                    <span className="font-hanzi text-xs font-medium text-[#0F766E]">
                      {domain.chineseLabel}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[11px] text-[#64748B]">{domain.summary}</p>
                </button>
              );
            })}
          </div>

          {/* Domain Vocabulary Cards */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredAcademicTerms.map((term) => (
              <div
                key={term.term}
                className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-hanzi text-2xl font-bold text-[#0F172A]">
                          {term.term}
                        </span>
                        <span className="font-mono text-xs text-[#0F766E]">{term.pinyin}</span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-[#334155]">{term.english}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-[#64748B]">{term.hskBand}</span>
                      <button
                        type="button"
                        onClick={() => void speakMandarin(term.term)}
                        aria-label={`Pronounce ${term.term}`}
                        className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0F766E] cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {term.collocations.map((col) => (
                      <span
                        key={col}
                        className="rounded border border-[#E2E8F0] bg-white px-2 py-0.5 font-hanzi text-xs text-[#475569]"
                      >
                        {col}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-3.5 border-t border-[#E2E8F0] pt-3">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-hanzi text-sm text-[#0F172A]">{term.example}</p>
                    <button
                      type="button"
                      onClick={() => void speakMandarin(term.example)}
                      aria-label={`Listen to ${term.term} example`}
                      className="shrink-0 text-[#0F766E] cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] text-[#64748B]">
                    {term.examplePinyin}
                  </p>
                  <p className="mt-0.5 text-xs text-[#475569]">{term.exampleEnglish}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Reusable Academic Sentence Frames */}
          <div className="mt-7 border-t border-[#E2E8F0] pt-5">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
              <BookOpen className="h-4 w-4 text-[#0F766E]" /> Reusable Academic Sentence Frames (
              {activeAcademicDomain.label})
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              {activeAcademicDomain.frames.map((f, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#CCFBF1] bg-[#F0FDFA] p-4"
                >
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#0F766E]">
                    {f.functionLabel}
                  </div>
                  <p className="mt-1 font-hanzi text-base font-semibold text-[#0F172A]">
                    {f.frame}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#475569]">{f.pinyin}</p>
                  <div className="mt-2.5 flex items-start justify-between gap-2 border-t border-[#CCFBF1] pt-2.5">
                    <div>
                      <p className="font-hanzi text-xs text-[#0F172A]">{f.example}</p>
                      <p className="mt-0.5 text-xs text-[#475569]">{f.english}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void speakMandarin(f.example)}
                      aria-label={`Listen to ${f.functionLabel} example`}
                      className="shrink-0 text-[#0F766E] cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          TAB 6: FORMAL VS INFORMAL CHINESE (书面语 vs 口语)
         ============================================================ */}
      {subTab === 'register' && (
        <section className="p-5 sm:p-6">
          {/* Interactive Full-Sentence Register Transformer */}
          <div className="border-b border-[#E2E8F0] pb-6">
            <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
              Formal vs Informal Chinese <span className="font-hanzi text-[#0F766E]">书面语 vs 口语</span>
            </h2>
            <p className="mt-1 text-xs text-[#475569]">
              See how the exact same message shifts across casual speech, polite workplace
              conversation, and formal written prose.
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {REGISTER_TRANSFORMATIONS.map((tf) => (
                <button
                  key={tf.id}
                  type="button"
                  onClick={() => setSelectedTransformId(tf.id)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                    activeTransform.id === tf.id
                      ? 'border-[#0F766E] bg-[#0F766E] text-white'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#0F172A]'
                  }`}
                >
                  {tf.scenario}
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
              <div className="text-xs font-medium text-[#475569]">
                Meaning: <span className="text-[#0F172A]">{activeTransform.english}</span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3">
                {[
                  {
                    label: 'Casual Spoken · 口语',
                    text: activeTransform.casual,
                    py: activeTransform.casualPinyin,
                    boxCls: 'border-[#E2E8F0] bg-white',
                    labelCls: 'text-[#64748B]',
                  },
                  {
                    label: 'Neutral Polite · 通用',
                    text: activeTransform.polite,
                    py: activeTransform.politePinyin,
                    boxCls: 'border-[#CBD5E1] bg-white',
                    labelCls: 'text-[#0F172A]',
                  },
                  {
                    label: 'Formal Written · 书面语',
                    text: activeTransform.formal,
                    py: activeTransform.formalPinyin,
                    boxCls: 'border-[#CCFBF1] bg-[#F0FDFA]',
                    labelCls: 'text-[#0F766E]',
                  },
                ].map((tier) => (
                  <div key={tier.label} className={`rounded-xl border p-4 ${tier.boxCls}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-mono text-[11px] font-semibold ${tier.labelCls}`}>
                        {tier.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => void speakMandarin(tier.text)}
                        aria-label={`Listen to ${tier.label}`}
                        className="text-[#0F766E] hover:text-[#0F172A] cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-2 font-hanzi text-base leading-relaxed text-[#0F172A]">
                      {tier.text}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#64748B]">{tier.py}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                <span className="font-semibold text-[#0F172A]">Key Register Shifts:</span>
                {activeTransform.keyShifts.map((shift) => (
                  <span
                    key={shift}
                    className="rounded border border-[#E2E8F0] bg-white px-2 py-0.5 font-hanzi text-xs text-[#0F766E]"
                  >
                    {shift}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Expression Comparison Table */}
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold text-[#0F172A]">
                High-Frequency Expression Equivalents
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {registerCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setRegisterCategory(cat)}
                    className={`rounded-md border px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                      registerCategory === cat
                        ? 'border-[#0F766E] bg-[#0F766E] text-white'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#0F172A]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 overflow-x-auto rounded-xl border border-[#E2E8F0]">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wide text-[#475569]">
                  <tr>
                    <th className="px-4 py-3">Casual Spoken (口语)</th>
                    <th className="px-4 py-3">Formal Written (书面语)</th>
                    <th className="px-4 py-3">Meaning</th>
                    <th className="px-4 py-3">Usage Context</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] bg-white">
                  {filteredRegisterPairs.map((pair) => (
                    <tr key={pair.id} className="hover:bg-[#F8FAFC]">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="font-hanzi text-base font-medium text-[#0F172A]">
                            {pair.informal}
                          </span>
                          <button
                            type="button"
                            onClick={() => void speakMandarin(pair.informal.split('/')[0].trim())}
                            className="text-[#64748B] hover:text-[#0F766E] cursor-pointer"
                            aria-label={`Pronounce ${pair.informal}`}
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="font-mono text-[11px] text-[#64748B]">
                          {pair.informalPinyin}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="font-hanzi text-base font-semibold text-[#0F766E]">
                            {pair.formal}
                          </span>
                          <button
                            type="button"
                            onClick={() => void speakMandarin(pair.formal.split('/')[0].trim())}
                            className="text-[#0F766E] hover:text-[#0F172A] cursor-pointer"
                            aria-label={`Pronounce ${pair.formal}`}
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="font-mono text-[11px] text-[#0F766E]">
                          {pair.formalPinyin}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-medium text-[#0F172A]">{pair.meaning}</td>
                      <td className="px-4 py-3 text-[#475569]">{pair.contextNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          TAB 7: CHINESE WRITING ASSISTANT (写作助手)
         ============================================================ */}
      {subTab === 'writing' && (
        <WritingAssistantPanel onPracticePassage={onPracticePassage} />
      )}
    </div>
  );
}
