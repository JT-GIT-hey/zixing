import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lightbulb,
  PenLine,
  RotateCcw,
  Search,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { HSK_GRAMMAR_PATTERNS } from '../data/grammarData';
import {
  evaluateSentenceConstruction,
  formatHskBandLabel,
  scrambleExerciseTokens,
  type GrammarCategory,
  type GrammarPattern,
} from '../utils/grammarAndReadingLogic';
import { speakMandarin } from '../utils/speech';

const GRAMMAR_PROGRESS_STORAGE_KEY = 'zixing_grammar_progress_v1';

function loadCompletedExercises(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(GRAMMAR_PROGRESS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

interface GrammarViewProps {
  selectedHskLevel: number;
  onSelectHskLevel: (level: number) => void;
  onPracticePassage: (text: string) => void;
}

interface IndexedTile {
  id: string;
  text: string;
}

export function GrammarView({
  selectedHskLevel,
  onSelectHskLevel,
  onPracticePassage,
}: GrammarViewProps) {
  const [selectedPatternId, setSelectedPatternId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | GrammarCategory>('All');
  const [exerciseIdx, setExerciseIdx] = useState<number>(0);
  const [showExercisePinyin, setShowExercisePinyin] = useState<boolean>(true);
  const [completedExerciseIds, setCompletedExerciseIds] = useState<string[]>(loadCompletedExercises);

  // Selected tiles in order (by tile.id)
  const [selectedTileIds, setSelectedTileIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{
    kind: 'correct' | 'incorrect' | 'incomplete';
    message: string;
  } | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        GRAMMAR_PROGRESS_STORAGE_KEY,
        JSON.stringify(completedExerciseIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [completedExerciseIds]);

  const patternsInLevel = useMemo(
    () => HSK_GRAMMAR_PATTERNS.filter((p) => p.hskLevel === selectedHskLevel),
    [selectedHskLevel]
  );

  // Preserve stable 1-based numbering within each HSK level
  const levelNumberById = useMemo(() => {
    const map = new Map<string, number>();
    patternsInLevel.forEach((p, i) => map.set(p.id, i + 1));
    return map;
  }, [patternsInLevel]);

  const categoriesInLevel = useMemo(() => {
    const counts = new Map<GrammarCategory, number>();
    for (const p of patternsInLevel) {
      if (p.category) {
        counts.set(p.category, (counts.get(p.category) || 0) + 1);
      }
    }
    return Array.from(counts.entries()).map(([category, count]) => ({ category, count }));
  }, [patternsInLevel]);

  // Reset filters when HSK level changes externally
  useEffect(() => {
    setCategoryFilter('All');
    setSearchQuery('');
  }, [selectedHskLevel]);

  const filteredPatterns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return patternsInLevel.filter((p) => {
      if (categoryFilter !== 'All' && p.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.patternChinese.toLowerCase().includes(q) ||
        p.patternPinyin.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        (p.category ? p.category.toLowerCase().includes(q) : false)
      );
    });
  }, [patternsInLevel, categoryFilter, searchQuery]);

  const activePattern: GrammarPattern = useMemo(() => {
    const inFiltered = filteredPatterns.find((p) => p.id === selectedPatternId);
    if (inFiltered) return inFiltered;
    if (filteredPatterns.length > 0) return filteredPatterns[0];
    const inLevel = patternsInLevel.find((p) => p.id === selectedPatternId);
    return inLevel || patternsInLevel[0] || HSK_GRAMMAR_PATTERNS[0];
  }, [filteredPatterns, patternsInLevel, selectedPatternId]);

  const activePatternLevelIdx = useMemo(
    () => patternsInLevel.findIndex((p) => p.id === activePattern.id),
    [patternsInLevel, activePattern.id]
  );

  const prevPatternInLevel =
    activePatternLevelIdx > 0 ? patternsInLevel[activePatternLevelIdx - 1] : null;
  const nextPatternInLevel =
    activePatternLevelIdx >= 0 && activePatternLevelIdx < patternsInLevel.length - 1
      ? patternsInLevel[activePatternLevelIdx + 1]
      : null;

  const activeExercise = activePattern.exercises[exerciseIdx] || activePattern.exercises[0];

  // Build deterministic scrambled word bank tiles for the active exercise
  const bankTiles: IndexedTile[] = useMemo(() => {
    if (!activeExercise) return [];
    const scrambled = scrambleExerciseTokens(activeExercise.correctOrder, activeExercise.id);
    return scrambled.map((text, idx) => ({
      id: `${activeExercise.id}-tile-${idx}`,
      text,
    }));
  }, [activeExercise]);

  // Reset exercise state whenever pattern or exercise index changes
  useEffect(() => {
    setSelectedTileIds([]);
    setFeedback(null);
  }, [activePattern.id, exerciseIdx]);

  // Reset exerciseIdx when switching pattern
  useEffect(() => {
    setExerciseIdx(0);
  }, [activePattern.id]);

  const completedSet = useMemo(() => new Set(completedExerciseIds), [completedExerciseIds]);

  const isPatternMastered = (pattern: GrammarPattern) =>
    pattern.exercises.length > 0 && pattern.exercises.every((ex) => completedSet.has(ex.id));

  const levelProgress = useMemo(() => {
    const map: Record<number, { mastered: number; total: number }> = {};
    for (let lv = 1; lv <= 7; lv += 1) {
      const list = HSK_GRAMMAR_PATTERNS.filter((p) => p.hskLevel === lv);
      map[lv] = {
        mastered: list.filter((p) =>
          p.exercises.every((ex) => completedSet.has(ex.id))
        ).length,
        total: list.length,
      };
    }
    return map;
  }, [completedSet]);

  const selectedTiles = useMemo(
    () =>
      selectedTileIds
        .map((id) => bankTiles.find((t) => t.id === id))
        .filter((t): t is IndexedTile => Boolean(t)),
    [selectedTileIds, bankTiles]
  );

  const remainingTiles = useMemo(() => {
    const picked = new Set(selectedTileIds);
    return bankTiles.filter((t) => !picked.has(t.id));
  }, [bankTiles, selectedTileIds]);

  const handlePickTile = (tileId: string) => {
    setSelectedTileIds((prev) => [...prev, tileId]);
    setFeedback(null);
  };

  const handleRemoveTile = (tileId: string) => {
    setSelectedTileIds((prev) => prev.filter((id) => id !== tileId));
    setFeedback(null);
  };

  const handleResetExercise = () => {
    setSelectedTileIds([]);
    setFeedback(null);
  };

  const handleHintNextTile = () => {
    if (!activeExercise) return;
    // Find first mismatch or next missing slot
    let validPrefixLen = 0;
    while (
      validPrefixLen < selectedTiles.length &&
      selectedTiles[validPrefixLen].text === activeExercise.correctOrder[validPrefixLen]
    ) {
      validPrefixLen += 1;
    }

    const validIds = selectedTileIds.slice(0, validPrefixLen);
    if (validPrefixLen >= activeExercise.correctOrder.length) return;

    const neededText = activeExercise.correctOrder[validPrefixLen];
    const usedSet = new Set(validIds);
    const nextTile = bankTiles.find((t) => !usedSet.has(t.id) && t.text === neededText);
    if (nextTile) {
      setSelectedTileIds([...validIds, nextTile.id]);
      setFeedback(null);
    }
  };

  const handleCheckSentence = () => {
    if (!activeExercise) return;
    const result = evaluateSentenceConstruction(
      selectedTiles.map((t) => t.text),
      activeExercise.correctOrder,
      activeExercise.alternateOrders
    );

    if (!result.isComplete) {
      setFeedback({
        kind: 'incomplete',
        message: `Place all ${activeExercise.correctOrder.length} word blocks before checking (${selectedTiles.length}/${activeExercise.correctOrder.length} placed).`,
      });
      return;
    }

    if (result.isCorrect) {
      setFeedback({
        kind: 'correct',
        message: activeExercise.explanation,
      });
      if (!completedSet.has(activeExercise.id)) {
        setCompletedExerciseIds((prev) => [...prev, activeExercise.id]);
      }
      void speakMandarin(result.builtSentence, 0.9);
    } else {
      setFeedback({
        kind: 'incorrect',
        message: `Not quite right yet — ${result.matchedPositionCount} of ${activeExercise.correctOrder.length} blocks are in the right position. Review the formula above or click Hint for the next block.`,
      });
    }
  };

  const totalExercises = useMemo(
    () => HSK_GRAMMAR_PATTERNS.reduce((sum, p) => sum + p.exercises.length, 0),
    []
  );

  return (
    <section aria-label="HSK Grammar Library" className="bg-white text-[#0F172A]">
      {/* HSK Band Filter Bar */}
      <div className="border-b border-slate-200 bg-white px-6 py-5 sm:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-[#0F766E]">
              {HSK_GRAMMAR_PATTERNS.length} Core Grammar Patterns · {totalExercises} Sentence
              Construction Drills · {completedExerciseIds.length} Completed
            </p>
            <h2 className="mt-1 font-editorial text-xl font-bold text-[#0F172A] sm:text-2xl">
              HSK Grammar Organised by Level
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-600">
            Learn each pattern with plain-English rules, structural formulas, learner mistake
            comparisons, and interactive sentence building.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Select HSK grammar level"
          className="mt-5 flex flex-wrap items-center gap-1.5"
        >
          {[1, 2, 3, 4, 5, 6, 7].map((level) => {
            const active = selectedHskLevel === level;
            const stats = levelProgress[level] || { mastered: 0, total: 0 };
            return (
              <button
                key={level}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  onSelectHskLevel(level);
                  setCategoryFilter('All');
                  setSearchQuery('');
                  const first = HSK_GRAMMAR_PATTERNS.find((p) => p.hskLevel === level);
                  if (first) setSelectedPatternId(first.id);
                }}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-[#0F172A]'
                }`}
              >
                <span>{formatHskBandLabel(level)}</span>{' '}
                <span
                  className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                    active ? 'text-[#2DD4BF]' : 'text-slate-500'
                  }`}
                >
                  {stats.mastered}/{stats.total}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Two-Zone Workspace */}
      <div className="grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left Pattern Directory */}
        <aside
          aria-label="Grammar patterns list"
          className="bg-[#F8FAFC] p-5 sm:p-6 lg:col-span-4"
        >
          <div className="mb-3 flex items-center justify-between text-xs text-slate-500">
            <span className="font-semibold text-[#0F172A]">
              {formatHskBandLabel(selectedHskLevel)} Syllabus
            </span>
            <span className="font-mono tabular-nums">
              {filteredPatterns.length}/{patternsInLevel.length} structures
            </span>
          </div>

          {/* Search Patterns Within Level */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="grammar-pattern-search" className="sr-only">
              Search grammar patterns in {formatHskBandLabel(selectedHskLevel)}
            </label>
            <input
              id="grammar-pattern-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${formatHskBandLabel(selectedHskLevel)} pattern, pinyin, or rule...`}
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-8 pl-8 text-xs text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear grammar search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0F172A] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Semantic Grammar Category Filter */}
          {categoriesInLevel.length > 1 && (
            <div
              role="group"
              aria-label="Filter grammar patterns by category"
              className="mt-3 flex flex-wrap gap-1.5"
            >
              <button
                type="button"
                aria-pressed={categoryFilter === 'All'}
                onClick={() => setCategoryFilter('All')}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  categoryFilter === 'All'
                    ? 'bg-[#0F172A] text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0F172A]'
                }`}
              >
                <span>All</span>{' '}
                <span className="font-mono text-[10px] opacity-80">({patternsInLevel.length})</span>
              </button>
              {categoriesInLevel.map(({ category, count }) => {
                const active = categoryFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategoryFilter(category)}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0F766E] text-white'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0F172A]'
                    }`}
                  >
                    <span>{category}</span>{' '}
                    <span className="font-mono text-[10px] opacity-80">({count})</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Pattern List */}
          <div className="mt-4 max-h-[380px] space-y-2.5 overflow-y-auto pr-1 lg:max-h-[780px]">
            {filteredPatterns.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-5 text-center">
                <p className="text-xs font-medium text-slate-600">
                  No grammar patterns match “{searchQuery}”.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCategoryFilter('All');
                  }}
                  className="mt-2.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F766E] hover:border-[#0F766E] cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              filteredPatterns.map((pattern) => {
                const selected = pattern.id === activePattern.id;
                const mastered = isPatternMastered(pattern);
                const solvedCount = pattern.exercises.filter((ex) =>
                  completedSet.has(ex.id)
                ).length;
                const seqNum = levelNumberById.get(pattern.id) ?? 1;
                return (
                  <button
                    key={pattern.id}
                    type="button"
                    onClick={() => setSelectedPatternId(pattern.id)}
                    aria-pressed={selected}
                    className={`w-full rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#0F766E] bg-white shadow-xs'
                        : 'border-slate-200 bg-white/80 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="truncate font-mono tabular-nums">
                        {String(seqNum).padStart(2, '0')}. {pattern.category || formatHskBandLabel(pattern.hskLevel)}
                      </span>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 font-mono text-[11px] tabular-nums ${
                          mastered ? 'font-semibold text-[#0F766E]' : 'text-slate-500'
                        }`}
                      >
                        {mastered && <CheckCircle2 className="h-3.5 w-3.5" />}
                        {solvedCount}/{pattern.exercises.length} built
                      </span>
                    </div>

                    <div className="mt-1.5 font-hanzi text-lg font-bold text-[#0F172A]">
                      {pattern.patternChinese}
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-[#0F172A]">
                      {pattern.title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{pattern.summary}</p>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Right Detailed Grammar Explanation + Sentence Builder */}
        <div className="p-6 sm:p-8 lg:col-span-8">
          {/* 1. Pattern Header & Simple English Explanation */}
          <div className="border-b border-slate-200 pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-[#0F766E]">
                {formatHskBandLabel(activePattern.hskLevel)} · Pattern{' '}
                {String((activePatternLevelIdx >= 0 ? activePatternLevelIdx : 0) + 1).padStart(2, '0')}
                /{patternsInLevel.length}
              </span>
              {activePattern.category && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-slate-700">{activePattern.category}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="font-mono">{activePattern.patternPinyin}</span>
            </div>

            <h3 className="mt-2 font-editorial text-2xl font-bold tracking-tight text-[#0F172A]">
              {activePattern.title}
            </h3>

            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700">
              {activePattern.explanation}
            </p>

            {/* 2. Sentence Structure & Formulas */}
            <div className="mt-6 space-y-3">
              <div>
                <div className="text-xs font-semibold text-slate-500">Sentence Structure</div>
                <div className="mt-2 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
                  {activePattern.formulaParts.map((part, idx) => (
                    <div key={`${part}-${idx}`} className="flex items-center gap-2">
                      <span
                        className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold ${
                          /[\u3400-\u9fff]/.test(part)
                            ? 'border-[#0F766E]/30 bg-[#F0FDFA] text-[#0F766E]'
                            : 'border-slate-200 bg-white text-[#0F172A]'
                        }`}
                      >
                        {part}
                      </span>
                      {idx < activePattern.formulaParts.length - 1 && (
                        <span className="font-mono text-xs text-slate-400" aria-hidden="true">
                          +
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {activePattern.secondaryFormula && (
                <div>
                  <div className="text-xs font-semibold text-slate-500">
                    {activePattern.secondaryFormula.label}
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                    {activePattern.secondaryFormula.parts.map((part, idx) => (
                      <div key={`${part}-${idx}`} className="flex items-center gap-2">
                        <span
                          className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-medium ${
                            /[\u3400-\u9fff]/.test(part)
                              ? 'border-[#0F766E]/30 bg-[#F0FDFA] text-[#0F766E]'
                              : 'border-slate-200 bg-white text-slate-700'
                          }`}
                        >
                          {part}
                        </span>
                        {idx < activePattern.secondaryFormula!.parts.length - 1 && (
                          <span className="font-mono text-xs text-slate-400" aria-hidden="true">
                            +
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 3. Authentic Examples with Pinyin, Translation & Free Audio */}
          <div className="border-b border-slate-200 py-6">
            <div className="flex items-center justify-between">
              <h4 className="font-editorial text-base font-bold text-[#0F172A]">
                Examples with Pinyin &amp; Translation
              </h4>
              <span className="text-xs text-slate-500">Click Listen for native Mandarin audio</span>
            </div>

            <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {activePattern.examples.map((ex, idx) => (
                <div
                  key={`${activePattern.id}-ex-${idx}`}
                  className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-hanzi text-lg font-medium text-[#0F172A]">
                      {ex.chinese}
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-[#0F766E]">{ex.pinyin}</div>
                    <div className="mt-1 text-sm text-slate-600">{ex.english}</div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void speakMandarin(ex.chinese, 0.9)}
                      aria-label={`Listen to example: ${ex.chinese}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] whitespace-nowrap transition-colors hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      Listen
                    </button>
                    <button
                      type="button"
                      onClick={() => onPracticePassage(ex.chinese)}
                      aria-label={`Practice writing example: ${ex.chinese}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 whitespace-nowrap transition-colors hover:bg-slate-50 hover:text-[#0F172A] cursor-pointer"
                    >
                      <PenLine className="h-3.5 w-3.5" />
                      Write
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Common Learner Mistakes */}
          <div className="border-b border-slate-200 py-6">
            <h4 className="font-editorial text-base font-bold text-[#0F172A]">
              Common Mistakes Made by Learners
            </h4>
            <div className="mt-4 space-y-3">
              {activePattern.commonMistakes.map((mistake, idx) => (
                <div
                  key={`${activePattern.id}-m-${idx}`}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                >
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-rose-200 bg-white p-3">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                        <XCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>Incorrect</span>
                      </div>
                      <div className="mt-1.5 font-hanzi text-base text-rose-900 line-through decoration-rose-400">
                        {mistake.wrong}
                      </div>
                    </div>

                    <div className="rounded-lg border border-emerald-200 bg-white p-3">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        <span>Natural Mandarin</span>
                      </div>
                      <div className="mt-1.5 font-hanzi text-base font-medium text-[#0F172A]">
                        {mistake.right}
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-700">
                    {mistake.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Interactive Sentence Construction Exercises */}
          {activeExercise && (
            <div className="pt-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h4 className="font-editorial text-base font-bold text-[#0F172A]">
                    Sentence Construction Exercise
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Click the Chinese word blocks in order to assemble a natural Mandarin sentence.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowExercisePinyin((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap hover:bg-slate-50 cursor-pointer"
                  >
                    {showExercisePinyin ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        Hide Pinyin
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        Show Pinyin
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Exercise selector tabs if multiple exercises exist */}
              {activePattern.exercises.length > 1 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {activePattern.exercises.map((ex, idx) => {
                    const isCurrent = idx === exerciseIdx;
                    const solved = completedSet.has(ex.id);
                    return (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => setExerciseIdx(idx)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                          isCurrent
                            ? 'bg-[#0F172A] text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {solved && (
                          <CheckCircle2
                            className={`h-3.5 w-3.5 ${
                              isCurrent ? 'text-[#2DD4BF]' : 'text-[#0F766E]'
                            }`}
                          />
                        )}
                        Exercise {idx + 1}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Prompt & Assembly Stage */}
              <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-medium text-slate-500">
                    Translate into Mandarin using{' '}
                    <span className="font-hanzi font-semibold text-[#0F766E]">
                      {activePattern.patternChinese}
                    </span>
                  </div>
                  {completedSet.has(activeExercise.id) && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Completed
                    </span>
                  )}
                </div>

                <p className="mt-2 text-lg font-semibold text-[#0F172A]">
                  “{activeExercise.promptEnglish}”
                </p>

                {/* Assembled Sentence Drop Zone */}
                <div
                  aria-label="Assembled sentence slots"
                  className="mt-4 flex min-h-[76px] flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-3.5"
                >
                  {selectedTiles.length === 0 ? (
                    <span className="text-xs text-slate-400">
                      Click word blocks below to build your sentence here...
                    </span>
                  ) : (
                    selectedTiles.map((tile) => (
                      <button
                        key={tile.id}
                        type="button"
                        onClick={() => handleRemoveTile(tile.id)}
                        title="Click to remove block"
                        className="flex flex-col items-center rounded-lg border border-[#0F766E] bg-[#F0FDFA] px-3 py-1.5 text-[#0F172A] transition-colors hover:bg-[#CCFBF1] cursor-pointer"
                      >
                        <span className="font-hanzi text-base font-semibold">{tile.text}</span>
                        {showExercisePinyin && activeExercise.chunkPinyin[tile.text] && (
                          <span className="font-mono text-[10px] text-[#0F766E]">
                            {activeExercise.chunkPinyin[tile.text]}
                          </span>
                        )}
                      </button>
                    ))
                  )}
                </div>

                {/* Scrambled Word Bank */}
                <div className="mt-4">
                  <div className="text-xs font-medium text-slate-500">Available Word Blocks</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {remainingTiles.map((tile) => (
                      <button
                        key={tile.id}
                        type="button"
                        onClick={() => handlePickTile(tile.id)}
                        className="flex flex-col items-center rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-[#0F172A] shadow-2xs transition-colors hover:border-[#0F766E] hover:bg-[#F0FDFA] cursor-pointer"
                      >
                        <span className="font-hanzi text-base font-medium">{tile.text}</span>
                        {showExercisePinyin && activeExercise.chunkPinyin[tile.text] && (
                          <span className="font-mono text-[10px] text-slate-500">
                            {activeExercise.chunkPinyin[tile.text]}
                          </span>
                        )}
                      </button>
                    ))}
                    {remainingTiles.length === 0 && (
                      <span className="text-xs text-slate-500">
                        All blocks placed — click Check Sentence below.
                      </span>
                    )}
                  </div>
                </div>

                {/* Exercise Controls */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCheckSentence}
                    className="rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#115E59] cursor-pointer"
                  >
                    Check Sentence
                  </button>
                  <button
                    type="button"
                    onClick={handleHintNextTile}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] whitespace-nowrap transition-colors hover:bg-slate-50 cursor-pointer"
                  >
                    <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
                    Hint Next Block
                  </button>
                  <button
                    type="button"
                    onClick={handleResetExercise}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 whitespace-nowrap transition-colors hover:bg-slate-50 hover:text-[#0F172A] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                </div>

                {/* Result Feedback */}
                {feedback && (
                  <div
                    role="status"
                    className={`mt-4 flex items-start gap-3 rounded-xl border p-4 text-xs leading-relaxed ${
                      feedback.kind === 'correct'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                        : 'border-amber-200 bg-amber-50 text-amber-950'
                    }`}
                  >
                    {feedback.kind === 'correct' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    )}
                    <div className="flex-1">
                      <div className="font-semibold">
                        {feedback.kind === 'correct'
                          ? 'Correct Sentence!'
                          : feedback.kind === 'incomplete'
                            ? 'Incomplete Sentence'
                            : 'Try Again'}
                      </div>
                      <p className="mt-1">{feedback.message}</p>
                      {feedback.kind === 'correct' && (
                        <div className="mt-2.5 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              void speakMandarin(activeExercise.correctOrder.join(''), 0.9)
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F766E] hover:bg-emerald-50 cursor-pointer"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                            Replay Audio
                          </button>
                          {exerciseIdx < activePattern.exercises.length - 1 && (
                            <button
                              type="button"
                              onClick={() => setExerciseIdx((i) => i + 1)}
                              className="rounded-lg bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                            >
                              Next Exercise
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Pattern Progression Footer */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
            <button
              type="button"
              disabled={!prevPatternInLevel}
              onClick={() => {
                if (prevPatternInLevel) setSelectedPatternId(prevPatternInLevel.id);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F766E] hover:text-[#0F766E] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous Pattern</span>
            </button>

            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {formatHskBandLabel(activePattern.hskLevel)} ·{' '}
              {String((activePatternLevelIdx >= 0 ? activePatternLevelIdx : 0) + 1).padStart(2, '0')}{' '}
              / {patternsInLevel.length}
            </span>

            {nextPatternInLevel ? (
              <button
                type="button"
                onClick={() => setSelectedPatternId(nextPatternInLevel.id)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E] cursor-pointer"
              >
                <span>Next Pattern</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : selectedHskLevel < 7 ? (
              <button
                type="button"
                onClick={() => {
                  const nextLv = selectedHskLevel + 1;
                  onSelectHskLevel(nextLv);
                  const first = HSK_GRAMMAR_PATTERNS.find((p) => p.hskLevel === nextLv);
                  if (first) setSelectedPatternId(first.id);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#115E59] cursor-pointer"
              >
                <span>Continue to {formatHskBandLabel(selectedHskLevel + 1)}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <span className="font-mono text-xs font-semibold text-[#0F766E]">
                End of HSK 7–9 Syllabus
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
