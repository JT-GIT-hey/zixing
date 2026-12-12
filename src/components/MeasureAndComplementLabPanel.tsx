import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Eye,
  EyeOff,
  RotateCcw,
  Search,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  COMPLEMENT_DRILL_QUESTIONS,
  MEASURE_DRILL_QUESTIONS,
  MEASURE_WORD_ENTRIES,
  VERB_COMPLEMENT_ENTRIES,
  type ComplementFamily,
  type MeasureCategory,
} from '../data/measureAndComplementData';
import {
  fillBlankSentence,
  filterComplementDrills,
  filterMeasureDrills,
  filterMeasureWords,
  filterVerbComplements,
  loadLabMasteryProgress,
  recordDrillOutcome,
  saveLabMasteryProgress,
  type LabMasteryProgress,
} from '../utils/measureAndComplementLogic';
import { speakMandarin } from '../utils/speech';

type LabWorkspace = 'measures' | 'complements' | 'drill';
type DrillTrack = 'measures' | 'complements';

const MEASURE_CATEGORIES: ('All' | MeasureCategory)[] = [
  'All',
  'People & Animals',
  'Flat & Bound',
  'Long, Tools & Nature',
  'Clothing & Pairs',
  'Vehicles & Places',
  'Containers & Food',
  'Actions & Abstract',
];

const COMPLEMENT_FAMILIES: ('All' | ComplementFamily)[] = [
  'All',
  'Resultative (结果补语)',
  'Directional (趋向补语)',
  'Potential (可能补语)',
  'Degree & State (程度/状态补语)',
];

interface MeasureAndComplementLabPanelProps {
  onOpenChar: (char: string) => void;
  initialWorkspace?: LabWorkspace;
}

export function MeasureAndComplementLabPanel({
  onOpenChar,
  initialWorkspace = 'measures',
}: MeasureAndComplementLabPanelProps) {
  const [workspace, setWorkspace] = useState<LabWorkspace>(initialWorkspace);
  const [measureCategory, setMeasureCategory] = useState<'All' | MeasureCategory>('All');
  const [measureQuery, setMeasureQuery] = useState<string>('');

  const [complementFamily, setComplementFamily] = useState<'All' | ComplementFamily>('All');
  const [complementQuery, setComplementQuery] = useState<string>('');

  // Drill state
  const [drillTrack, setDrillTrack] = useState<DrillTrack>('measures');
  const [drillCategory, setDrillCategory] = useState<'All' | MeasureCategory>('All');
  const [drillFamily, setDrillFamily] = useState<'All' | ComplementFamily>('All');
  const [drillIndex, setDrillIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showPinyinHint, setShowPinyinHint] = useState<boolean>(true);
  const [progress, setProgress] = useState<LabMasteryProgress>(() => loadLabMasteryProgress());

  useEffect(() => {
    setWorkspace(initialWorkspace);
  }, [initialWorkspace]);

  const visibleMeasures = useMemo(
    () => filterMeasureWords(measureCategory, measureQuery),
    [measureCategory, measureQuery]
  );

  const visibleComplements = useMemo(
    () => filterVerbComplements(complementFamily, complementQuery),
    [complementFamily, complementQuery]
  );

  const activeMeasureDrills = useMemo(
    () => filterMeasureDrills(drillCategory),
    [drillCategory]
  );
  const activeComplementDrills = useMemo(
    () => filterComplementDrills(drillFamily),
    [drillFamily]
  );

  const currentDrillList = drillTrack === 'measures' ? activeMeasureDrills : activeComplementDrills;
  const activeQuestion =
    currentDrillList[drillIndex % Math.max(1, currentDrillList.length)] ||
    (drillTrack === 'measures' ? MEASURE_DRILL_QUESTIONS[0] : COMPLEMENT_DRILL_QUESTIONS[0]);

  const handleChooseDrillOption = (opt: string) => {
    if (selectedOption !== null) return;
    setSelectedOption(opt);
    const isCorrect = opt === activeQuestion.correct;
    const updated = recordDrillOutcome(
      progress,
      drillTrack === 'measures' ? 'measure' : 'complement',
      activeQuestion.id,
      isCorrect
    );
    setProgress(updated);
    saveLabMasteryProgress(updated);
  };

  const handleNextDrill = () => {
    setDrillIndex((prev) => (prev + 1) % Math.max(1, currentDrillList.length));
    setSelectedOption(null);
  };

  const totalAttempts = progress.measureAttempts + progress.complementAttempts;
  const totalCorrect = progress.measureCorrect + progress.complementCorrect;
  const overallAccuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null;

  return (
    <div className="bg-white text-[#101418]">
      {/* Lab Header & Workspace Toggle */}
      <div className="border-b border-[#DCE0DD] px-6 py-6 sm:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-[28px] font-bold text-[#101418]">
              Measure words (量词) and verb complements (补语)
            </h2>
            <p className="mt-1.5 text-base text-[#4B5563]">
              Study {MEASURE_WORD_ENTRIES.length} HSK classifiers by visual category, contrast all{' '}
              {VERB_COMPLEMENT_ENTRIES.length} core verb complements, and practice with 36
              contextual drills.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Measure Word and Verb Complement Lab views"
            className="inline-flex shrink-0 flex-wrap items-center gap-1 border border-[#DCE0DD] bg-[#F4F5F4] p-1 sm:flex-nowrap"
          >
            {(
              [
                { id: 'measures', label: `Measure Words (${MEASURE_WORD_ENTRIES.length})` },
                { id: 'complements', label: `Verb Complements (${VERB_COMPLEMENT_ENTRIES.length})` },
                { id: 'drill', label: 'Interactive Drills (36)' },
              ] as { id: LabWorkspace; label: string }[]
            ).map((tab) => {
              const active = workspace === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`mc-lab-tab-${tab.id}`}
                  onClick={() => setWorkspace(tab.id)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#101418] text-white'
                      : 'text-slate-600 hover:bg-white hover:text-[#101418]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mastery Progress Bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4 text-xs">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 font-mono tabular-nums">
            <span className="text-slate-600">
              Measure Drills:{' '}
              <strong className="text-[#101418]">
                {progress.masteredMeasureIds.length}/{MEASURE_DRILL_QUESTIONS.length}
              </strong>
            </span>
            <span className="text-slate-600">
              Complement Drills:{' '}
              <strong className="text-[#101418]">
                {progress.masteredComplementIds.length}/{COMPLEMENT_DRILL_QUESTIONS.length}
              </strong>
            </span>
            <span className="text-slate-600">
              Accuracy:{' '}
              <strong className="text-[#B83227]">
                {overallAccuracy !== null ? `${overallAccuracy}%` : '—'}
              </strong>
            </span>
          </div>

          {workspace === 'drill' ? (
            <button
              type="button"
              onClick={() => setWorkspace('measures')}
              className="text-xs font-semibold text-slate-600 hover:text-[#B83227] hover:underline cursor-pointer"
            >
              ← Browse Reference Guides
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setWorkspace('drill');
                setSelectedOption(null);
              }}
              className="text-xs font-semibold text-[#B83227] hover:underline cursor-pointer"
            >
              Jump to Interactive Drill →
            </button>
          )}
        </div>
      </div>

      {/* ============================================================
          WORKSPACE 1: MEASURE WORDS (量词) EXPLORER
         ============================================================ */}
      {workspace === 'measures' && (
        <div className="p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 xl:flex-row xl:items-center">
            <div className="flex flex-wrap gap-1.5">
              {MEASURE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setMeasureCategory(cat)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    measureCategory === cat
                      ? 'bg-[#B83227] text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full shrink-0 xl:w-60">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                data-testid="measure-search-input"
                value={measureQuery}
                onChange={(e) => setMeasureQuery(e.target.value)}
                placeholder="Search classifier or noun (ticket, 张)..."
                className="w-full rounded-lg border border-slate-300 bg-[#F4F5F4] py-2 pr-3 pl-8 text-xs text-[#101418] focus:border-[#B83227] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div
            data-testid="measure-cards-grid"
            className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2"
          >
            {visibleMeasures.map((mw) => (
              <article
                key={mw.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-baseline gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenChar(mw.char)}
                        title={`Inspect ${mw.char} stroke order in dictionary`}
                        className="font-hanzi text-3xl font-semibold text-[#101418] hover:text-[#B83227] cursor-pointer"
                      >
                        {mw.char}
                      </button>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-semibold text-[#B83227]">
                            {mw.pinyin}
                          </span>
                          <button
                            type="button"
                            onClick={() => void speakMandarin(mw.char, 0.85)}
                            aria-label={`Pronounce ${mw.char}`}
                            className="inline-flex h-6 w-6 items-center justify-center rounded border border-slate-200 text-slate-600 hover:border-[#B83227] hover:text-[#B83227] cursor-pointer"
                          >
                            <Volume2 className="h-3 w-3" />
                          </button>
                        </div>
                        <div className="text-xs font-medium text-slate-700">{mw.coreMeaning}</div>
                      </div>
                    </div>

                    <div className="text-right font-mono text-[11px] text-slate-500 shrink-0">
                      <div>HSK {mw.hskLevel}</div>
                      <div className="text-[10px] text-slate-400">{mw.category}</div>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600">{mw.usageRule}</p>

                  {/* Collocation Pairings */}
                  <div className="mt-3.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {mw.collocations.map((col) => (
                      <button
                        key={col.phrase}
                        type="button"
                        onClick={() => void speakMandarin(col.phrase, 0.88)}
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-[#F4F5F4] px-3 py-2 text-left transition-colors hover:border-[#B83227] hover:bg-white cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="font-hanzi text-sm font-medium text-[#101418]">
                            {col.phrase}
                          </div>
                          <div className="truncate font-mono text-[10px] text-[#B83227]">
                            {col.pinyin} · {col.english}
                          </div>
                        </div>
                        <Volume2 className="h-3 w-3 shrink-0 text-slate-400" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Common Mistake & Contrast */}
                <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-600">
                  <span className="font-semibold text-amber-800">Watch out:</span>{' '}
                  {mw.commonMistake}
                  {mw.contrastNote && (
                    <div className="mt-1 text-slate-500">{mw.contrastNote}</div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================
          WORKSPACE 2: VERB COMPLEMENTS (补语) EXPLORER
         ============================================================ */}
      {workspace === 'complements' && (
        <div className="p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-1.5">
              {COMPLEMENT_FAMILIES.map((fam) => (
                <button
                  key={fam}
                  type="button"
                  onClick={() => setComplementFamily(fam)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    complementFamily === fam
                      ? 'bg-[#B83227] text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-400'
                  }`}
                >
                  {fam}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={complementQuery}
                onChange={(e) => setComplementQuery(e.target.value)}
                placeholder="Search complement (起来, 完, afford)..."
                className="w-full rounded-lg border border-slate-300 bg-[#F4F5F4] py-2 pr-3 pl-8 text-xs text-[#101418] focus:border-[#B83227] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div
            data-testid="complement-cards-grid"
            className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2"
          >
            {visibleComplements.map((vc) => (
              <article
                key={vc.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[11px] font-semibold text-[#B83227]">
                        {vc.family} · HSK {vc.hskLevel}
                      </span>
                      <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                        <h3 className="font-hanzi text-2xl font-semibold text-[#101418]">
                          {vc.complement}
                        </h3>
                        <span className="font-mono text-xs text-slate-500">{vc.pinyin}</span>
                      </div>
                    </div>

                    <span className="rounded-md border border-slate-200 bg-[#F4F5F4] px-2.5 py-1 font-mono text-[11px] font-medium text-[#101418]">
                      {vc.formula}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm font-medium text-[#101418]">{vc.meaning}</p>
                  {vc.extendedNote && (
                    <p className="mt-1 text-xs text-[#B83227]">{vc.extendedNote}</p>
                  )}

                  <div className="mt-2.5 font-mono text-xs text-slate-600">
                    <span className="text-slate-400">Negative:</span> {vc.negativeForm}
                  </div>

                  {/* Authentic Examples */}
                  <div className="mt-3.5 space-y-2">
                    {vc.examples.map((ex) => (
                      <button
                        key={ex.sentence}
                        type="button"
                        onClick={() => void speakMandarin(ex.sentence, 0.88)}
                        className="flex w-full items-start justify-between gap-3 rounded-lg border border-slate-200 bg-[#F4F5F4] p-3 text-left transition-colors hover:border-[#B83227] hover:bg-white cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="font-hanzi text-sm font-medium text-[#101418]">
                            {ex.sentence}
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] text-[#B83227]">
                            {ex.pinyin}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-600">{ex.english}</div>
                        </div>
                        <Volume2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-600">
                  <span className="font-semibold text-amber-800">Common mistake:</span>{' '}
                  {vc.commonMistake}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================
          WORKSPACE 3: CONTEXTUAL INTERACTIVE DRILL
         ============================================================ */}
      {workspace === 'drill' && (
        <div className="p-6 sm:p-8">
          <div className="mx-auto max-w-3xl">
            {/* Drill Track Switcher & Sub-Filter */}
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-testid="drill-track-measures"
                  onClick={() => {
                    setDrillTrack('measures');
                    setDrillIndex(0);
                    setSelectedOption(null);
                  }}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                    drillTrack === 'measures'
                      ? 'bg-[#B83227] text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-400'
                  }`}
                >
                  Measure Words ({MEASURE_DRILL_QUESTIONS.length})
                </button>
                <button
                  type="button"
                  data-testid="drill-track-complements"
                  onClick={() => {
                    setDrillTrack('complements');
                    setDrillIndex(0);
                    setSelectedOption(null);
                  }}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                    drillTrack === 'complements'
                      ? 'bg-[#B83227] text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-400'
                  }`}
                >
                  Verb Complements ({COMPLEMENT_DRILL_QUESTIONS.length})
                </button>
              </div>

              <div className="flex items-center gap-2">
                {drillTrack === 'measures' ? (
                  <select
                    aria-label="Filter measure word drills by category"
                    value={drillCategory}
                    onChange={(e) => {
                      setDrillCategory(e.target.value as 'All' | MeasureCategory);
                      setDrillIndex(0);
                      setSelectedOption(null);
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-[#101418]"
                  >
                    {MEASURE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                ) : (
                  <select
                    aria-label="Filter complement drills by family"
                    value={drillFamily}
                    onChange={(e) => {
                      setDrillFamily(e.target.value as 'All' | ComplementFamily);
                      setDrillIndex(0);
                      setSelectedOption(null);
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-[#101418]"
                  >
                    {COMPLEMENT_FAMILIES.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                )}

                <button
                  type="button"
                  onClick={() => setShowPinyinHint((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-600 hover:border-slate-400 cursor-pointer"
                >
                  {showPinyinHint ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  Pinyin
                </button>
              </div>
            </div>

            {/* Active Question Card */}
            <div
              data-testid="mc-drill-card"
              className="mt-5 rounded-xl border border-slate-200 bg-[#F4F5F4] p-6"
            >
              <div className="flex items-center justify-between font-mono text-xs text-[#B83227]">
                <span>
                  {drillTrack === 'measures' ? 'MEASURE WORD DRILL' : 'VERB-COMPLEMENT DRILL'} · HSK{' '}
                  {activeQuestion.hskLevel}
                </span>
                <span className="text-slate-500 tabular-nums">
                  Question {(drillIndex % currentDrillList.length) + 1} / {currentDrillList.length}
                </span>
              </div>

              <p className="mt-4 font-hanzi text-2xl leading-relaxed font-medium text-[#101418]">
                {selectedOption !== null
                  ? fillBlankSentence(activeQuestion.sentenceWithBlank, activeQuestion.correct)
                  : activeQuestion.sentenceWithBlank}
              </p>

              {showPinyinHint && (
                <p className="mt-2 font-mono text-xs text-[#B83227]">{activeQuestion.pinyin}</p>
              )}
              <p className="mt-2 text-sm text-slate-600">{activeQuestion.english}</p>

              {/* 4 Choice Buttons */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {activeQuestion.options.map((opt) => {
                  const isSelected = selectedOption === opt;
                  const isCorrect = selectedOption !== null && opt === activeQuestion.correct;
                  const isWrong = isSelected && opt !== activeQuestion.correct;
                  return (
                    <button
                      key={opt}
                      type="button"
                      data-testid={`mc-drill-opt-${opt}`}
                      disabled={selectedOption !== null}
                      onClick={() => handleChooseDrillOption(opt)}
                      className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3.5 font-hanzi text-xl font-medium transition-colors ${
                        isCorrect
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : isWrong
                            ? 'border-rose-400 bg-rose-50 text-rose-900'
                            : 'border-slate-300 bg-white text-[#101418] hover:border-[#B83227] hover:bg-[#FDF2F1] cursor-pointer disabled:cursor-default'
                      }`}
                    >
                      <span>{opt}</span>
                      {isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                      {isWrong && <XCircle className="h-4 w-4 text-rose-600" />}
                    </button>
                  );
                })}
              </div>

              {/* Instant Explanation & Completed Sentence Audio */}
              {selectedOption !== null && (
                <div
                  data-testid="mc-drill-feedback"
                  className={`mt-5 rounded-xl border p-4 ${
                    selectedOption === activeQuestion.correct
                      ? 'border-emerald-200 bg-emerald-50/70'
                      : 'border-amber-200 bg-amber-50/70'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101418]">
                      {selectedOption === activeQuestion.correct ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Correct!
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-rose-600" /> Correct answer:{' '}
                          <span className="font-hanzi text-sm text-[#B83227]">
                            {activeQuestion.correct}
                          </span>
                        </>
                      )}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        void speakMandarin(
                          fillBlankSentence(activeQuestion.sentenceWithBlank, activeQuestion.correct),
                          0.88
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#101418] hover:border-[#B83227] cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5 text-[#B83227]" /> Hear Completed Sentence
                    </button>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    {activeQuestion.explanation}
                  </p>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setDrillIndex(0);
                    setSelectedOption(null);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#101418] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Restart Deck
                </button>
                <button
                  type="button"
                  data-testid="mc-drill-next-btn"
                  onClick={handleNextDrill}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#101418] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B83227] cursor-pointer"
                >
                  Next Question <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
