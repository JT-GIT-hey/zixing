import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Highlighter,
  Languages,
  PenLine,
  Play,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { GRADED_READINGS } from '../data/readingLibrary';
import {
  computeReadingCoverage,
  formatHskBandLabel,
  isTokenUnfamiliar,
  sentenceTokensToChinese,
  type FamiliarityContext,
  type GradedReading,
  type ReadingToken,
} from '../utils/grammarAndReadingLogic';
import { extractChineseChars, type SrsRecord } from '../utils/hanziLogic';
import { speakMandarin, stopMandarinAudio } from '../utils/speech';

const KNOWN_WORDS_KEY = 'zixing_reader_known_words_v1';
const FLAGGED_WORDS_KEY = 'zixing_reader_flagged_words_v1';
const MASTERY_LEVEL_KEY = 'zixing_reader_mastery_level_v1';
const COMPLETED_READINGS_KEY = 'zixing_completed_readings_v1';

function loadStringArray(key: string): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function loadMasteryLevel(): number {
  if (typeof window === 'undefined') return 1;
  try {
    const raw = window.localStorage.getItem(MASTERY_LEVEL_KEY);
    const num = raw !== null ? Number(raw) : 1;
    return Number.isFinite(num) && num >= 0 && num <= 7 ? num : 1;
  } catch {
    return 1;
  }
}

interface ReadingLibraryViewProps {
  selectedHskLevel: number;
  onSelectHskLevel: (level: number) => void;
  savedChars: string[];
  srsMap: Record<string, SrsRecord>;
  onToggleSave: (char: string) => void;
  onAddSavedChars: (chars: string[]) => void;
  onOpenChar: (char: string) => void;
  onPracticePassage: (text: string) => void;
}

export function ReadingLibraryView({
  selectedHskLevel,
  onSelectHskLevel,
  savedChars,
  srsMap,
  onToggleSave,
  onAddSavedChars,
  onOpenChar,
  onPracticePassage,
}: ReadingLibraryViewProps) {
  const [selectedReadingId, setSelectedReadingId] = useState<string>('');
  const [showPinyin, setShowPinyin] = useState<boolean>(true);
  const [showTranslation, setShowTranslation] = useState<boolean>(false);
  const [revealedSentenceIds, setRevealedSentenceIds] = useState<Record<string, boolean>>({});
  const [highlightUnfamiliar, setHighlightUnfamiliar] = useState<boolean>(true);

  const [masteredHskLevel, setMasteredHskLevel] = useState<number>(loadMasteryLevel);
  const [knownWordsList, setKnownWordsList] = useState<string[]>(() =>
    loadStringArray(KNOWN_WORDS_KEY)
  );
  const [flaggedWordsList, setFlaggedWordsList] = useState<string[]>(() =>
    loadStringArray(FLAGGED_WORDS_KEY)
  );
  const [completedReadings, setCompletedReadings] = useState<string[]>(() =>
    loadStringArray(COMPLETED_READINGS_KEY)
  );

  const [selectedToken, setSelectedToken] = useState<ReadingToken | null>(null);
  const [narrationSpeed, setNarrationSpeed] = useState<number>(0.9);
  const [isNarrating, setIsNarrating] = useState<boolean>(false);
  const [activeSentenceId, setActiveSentenceId] = useState<string | null>(null);
  const narrationRunRef = useRef<number>(0);

  // Comprehension quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [vaultSavedFeedback, setVaultSavedFeedback] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(MASTERY_LEVEL_KEY, String(masteredHskLevel));
    } catch {
      // Ignore
    }
  }, [masteredHskLevel]);

  useEffect(() => {
    try {
      window.localStorage.setItem(KNOWN_WORDS_KEY, JSON.stringify(knownWordsList));
    } catch {
      // Ignore
    }
  }, [knownWordsList]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FLAGGED_WORDS_KEY, JSON.stringify(flaggedWordsList));
    } catch {
      // Ignore
    }
  }, [flaggedWordsList]);

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPLETED_READINGS_KEY, JSON.stringify(completedReadings));
    } catch {
      // Ignore
    }
  }, [completedReadings]);

  // Stop narration when unmounting
  useEffect(() => {
    return () => {
      narrationRunRef.current += 1;
      stopMandarinAudio();
    };
  }, []);

  const readingsInLevel = useMemo(
    () => GRADED_READINGS.filter((r) => r.hskLevel === selectedHskLevel),
    [selectedHskLevel]
  );

  const activeReading: GradedReading = useMemo(() => {
    const match = readingsInLevel.find((r) => r.id === selectedReadingId);
    return match || readingsInLevel[0] || GRADED_READINGS[0];
  }, [readingsInLevel, selectedReadingId]);

  const familiarityCtx: FamiliarityContext = useMemo(
    () => ({
      masteredHskLevel,
      knownWords: new Set(knownWordsList),
      flaggedUnknownWords: new Set(flaggedWordsList),
      srsMap,
    }),
    [masteredHskLevel, knownWordsList, flaggedWordsList, srsMap]
  );

  const coverage = useMemo(
    () => computeReadingCoverage(activeReading, familiarityCtx),
    [activeReading, familiarityCtx]
  );

  // Reset per-reading UI state when switching stories
  useEffect(() => {
    narrationRunRef.current += 1;
    stopMandarinAudio();
    setIsNarrating(false);
    setActiveSentenceId(null);
    setRevealedSentenceIds({});
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setVaultSavedFeedback(null);

    // Pre-select the first unfamiliar word (or first word) so inspector is immediately helpful
    const firstUnfamiliar = coverage.unfamiliarTokens[0];
    const firstWord = activeReading.sentences[0]?.tokens.find((tok) => !tok.isPunctuation) || null;
    setSelectedToken(firstUnfamiliar || firstWord);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeReading.id]);

  const completedReadingSet = useMemo(() => new Set(completedReadings), [completedReadings]);
  const savedCharSet = useMemo(() => new Set(savedChars), [savedChars]);

  const handleStopNarration = () => {
    narrationRunRef.current += 1;
    stopMandarinAudio();
    setIsNarrating(false);
    setActiveSentenceId(null);
  };

  const handleNarrateFullStory = async () => {
    if (isNarrating) {
      handleStopNarration();
      return;
    }

    const runId = ++narrationRunRef.current;
    setIsNarrating(true);

    for (const sentence of activeReading.sentences) {
      if (narrationRunRef.current !== runId) break;
      setActiveSentenceId(sentence.id);
      const chinese = sentenceTokensToChinese(sentence.tokens);
      await speakMandarin(chinese, narrationSpeed);
      if (narrationRunRef.current !== runId) break;
      await new Promise((r) => window.setTimeout(r, 260));
    }

    if (narrationRunRef.current === runId) {
      setIsNarrating(false);
      setActiveSentenceId(null);
    }
  };

  const handleSpeakSentence = async (sentenceId: string, text: string) => {
    narrationRunRef.current += 1;
    setIsNarrating(false);
    setActiveSentenceId(sentenceId);
    await speakMandarin(text, narrationSpeed);
    setActiveSentenceId((curr) => (curr === sentenceId ? null : curr));
  };

  const handleMarkWordKnown = (word: string) => {
    setFlaggedWordsList((prev) => prev.filter((w) => w !== word));
    setKnownWordsList((prev) => (prev.includes(word) ? prev : [...prev, word]));
  };

  const handleMarkWordUnfamiliar = (word: string) => {
    setKnownWordsList((prev) => prev.filter((w) => w !== word));
    setFlaggedWordsList((prev) => (prev.includes(word) ? prev : [...prev, word]));
  };

  const handleSaveUnfamiliarToVault = () => {
    const chars = extractChineseChars(
      coverage.unfamiliarTokens.map((tok) => tok.text).join(''),
      true
    );
    if (chars.length > 0) {
      onAddSavedChars(chars);
      setVaultSavedFeedback(`Added ${chars.length} characters to your Vocabulary Vault.`);
    }
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    const correctCount = activeReading.questions.filter(
      (q) => selectedAnswers[q.id] === q.correctIndex
    ).length;
    if (
      correctCount === activeReading.questions.length &&
      !completedReadingSet.has(activeReading.id)
    ) {
      setCompletedReadings((prev) => [...prev, activeReading.id]);
    }
  };

  const quizScore = activeReading.questions.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;
  const allQuestionsAnswered = activeReading.questions.every(
    (q) => selectedAnswers[q.id] !== undefined
  );

  const selectedTokenUnfamiliar = selectedToken
    ? isTokenUnfamiliar(selectedToken, familiarityCtx)
    : false;
  const selectedTokenChars = selectedToken ? extractChineseChars(selectedToken.text, true) : [];

  return (
    <section aria-label="Graded Reading Library" className="bg-white text-[#0F172A]">
      {/* Top Library Header & HSK Band Selector */}
      <div className="border-b border-slate-200 bg-white px-6 py-5 sm:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-[#0F766E]">
              {GRADED_READINGS.length} Graded Stories &amp; Articles · HSK 1 through HSK 7–9 ·{' '}
              {completedReadings.length} Completed
            </p>
            <h2 className="mt-1 font-editorial text-xl font-bold text-[#0F172A] sm:text-2xl">
              Graded Reading Library
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-600">
            Move beyond isolated flashcards with level-matched stories, clickable compound
            vocabulary, audio narration, comprehension checks, and automatic unfamiliar-word
            highlighting.
          </p>
        </div>

        {/* HSK Band Filter Buttons */}
        <div
          role="tablist"
          aria-label="Filter graded readings by HSK level"
          className="mt-5 flex flex-wrap items-center gap-1.5"
        >
          {[1, 2, 3, 4, 5, 6, 7].map((level) => {
            const active = selectedHskLevel === level;
            const list = GRADED_READINGS.filter((r) => r.hskLevel === level);
            const done = list.filter((r) => completedReadingSet.has(r.id)).length;
            return (
              <button
                key={level}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  onSelectHskLevel(level);
                  const first = GRADED_READINGS.find((r) => r.hskLevel === level);
                  if (first) setSelectedReadingId(first.id);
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
                  {done}/{list.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Story Selector Cards for Active HSK Band */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {readingsInLevel.map((reading) => {
            const active = reading.id === activeReading.id;
            const done = completedReadingSet.has(reading.id);
            const stats = computeReadingCoverage(reading, familiarityCtx);
            return (
              <button
                key={reading.id}
                type="button"
                onClick={() => setSelectedReadingId(reading.id)}
                aria-pressed={active}
                className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#0F766E] bg-[#F0FDFA]/50'
                    : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    {reading.category} · {reading.readTimeMinutes} min read
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-[#0F766E]">
                    {done ? 'Completed · ' : ''}
                    {stats.knownPercentage}% familiar
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                  <span className="font-hanzi text-lg font-bold text-[#0F172A]">
                    {reading.titleChinese}
                  </span>
                  <span className="text-sm font-medium text-slate-600">{reading.titleEnglish}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{reading.summary}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Reader Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#F8FAFC] px-6 py-3.5 sm:px-8">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPinyin((v) => !v)}
            aria-pressed={showPinyin}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              showPinyin
                ? 'border-[#0F172A] bg-[#0F172A] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {showPinyin ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            Pinyin
          </button>

          <button
            type="button"
            onClick={() => setShowTranslation((v) => !v)}
            aria-pressed={showTranslation}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              showTranslation
                ? 'border-[#0F172A] bg-[#0F172A] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Languages className="h-3.5 w-3.5" />
            English Translation
          </button>

          <button
            type="button"
            onClick={() => setHighlightUnfamiliar((v) => !v)}
            aria-pressed={highlightUnfamiliar}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              highlightUnfamiliar
                ? 'border-amber-400 bg-amber-50 text-amber-900'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Highlighter className="h-3.5 w-3.5" />
            Highlight Unfamiliar ({coverage.unfamiliarUniqueWords})
          </button>
        </div>

        {/* Mastery Level + Audio Narration Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600">
            <span className="whitespace-nowrap">My Level:</span>
            <select
              aria-label="My mastered HSK vocabulary level"
              value={masteredHskLevel}
              onChange={(e) => setMasteredHskLevel(Number(e.target.value))}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
            >
              <option value={0}>New Learner (Highlight HSK 1+)</option>
              <option value={1}>Know HSK 1 (Highlight HSK 2+)</option>
              <option value={2}>Know HSK 2 (Highlight HSK 3+)</option>
              <option value={3}>Know HSK 3 (Highlight HSK 4+)</option>
              <option value={4}>Know HSK 4 (Highlight HSK 5+)</option>
              <option value={5}>Know HSK 5 (Highlight HSK 6+)</option>
              <option value={6}>Know HSK 6 (Highlight HSK 7–9)</option>
            </select>
          </label>

          <div className="flex items-center gap-1.5">
            <select
              aria-label="Audio narration speed"
              value={narrationSpeed}
              onChange={(e) => setNarrationSpeed(Number(e.target.value))}
              className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 font-mono text-xs text-[#0F172A]"
            >
              <option value={0.72}>0.75x</option>
              <option value={0.9}>1.0x</option>
              <option value={1.08}>1.15x</option>
            </select>

            <button
              type="button"
              onClick={() => void handleNarrateFullStory()}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                isNarrating
                  ? 'bg-rose-600 text-white hover:bg-rose-700'
                  : 'bg-[#0F766E] text-white hover:bg-[#115E59]'
              }`}
            >
              {isNarrating ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current" />
                  Stop Narration
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Listen to Story
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Two-Zone Reading Stage & Vocabulary Inspector */}
      <div className="grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left: Graded Passage & Comprehension Questions */}
        <div className="p-6 sm:p-8 lg:col-span-8">
          {/* Article Title Block */}
          <div className="border-b border-slate-200 pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-[#0F766E]">
                {formatHskBandLabel(activeReading.hskLevel)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeReading.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {coverage.knownUniqueWords}/{coverage.totalUniqueWords} words familiar (
                {coverage.knownPercentage}%)
              </span>
            </div>
            <h3 className="mt-2 font-hanzi text-2xl font-bold text-[#0F172A] sm:text-3xl">
              {activeReading.titleChinese}
            </h3>
            {showPinyin && (
              <p className="mt-1 font-mono text-xs text-[#0F766E]">{activeReading.titlePinyin}</p>
            )}
            <p className="mt-1 text-base font-medium text-slate-600">{activeReading.titleEnglish}</p>
          </div>

          {/* Interactive Segmented Chinese Sentences */}
          <div className="divide-y divide-slate-100 py-4">
            {activeReading.sentences.map((sentence, idx) => {
              const plainChinese = sentenceTokensToChinese(sentence.tokens);
              const isSpeaking = activeSentenceId === sentence.id;
              const isTransVisible = showTranslation || Boolean(revealedSentenceIds[sentence.id]);

              return (
                <article
                  key={sentence.id}
                  className={`rounded-xl px-3 py-5 transition-colors ${
                    isSpeaking ? 'bg-[#F0FDFA]' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-end gap-x-1 gap-y-3 leading-none">
                      {sentence.tokens.map((tok, tokIdx) => {
                        if (tok.isPunctuation) {
                          return (
                            <span
                              key={`${sentence.id}-${tokIdx}`}
                              className="pb-1 font-hanzi text-2xl text-slate-500 select-none"
                            >
                              {tok.text}
                            </span>
                          );
                        }

                        const unfamiliar = isTokenUnfamiliar(tok, familiarityCtx);
                        const isSelected =
                          selectedToken?.text === tok.text && selectedToken?.pinyin === tok.pinyin;

                        return (
                          <button
                            key={`${sentence.id}-${tokIdx}`}
                            type="button"
                            onClick={() => {
                              setSelectedToken(tok);
                              void speakMandarin(tok.text, 0.9);
                            }}
                            aria-label={`${tok.text} (${tok.pinyin}): ${tok.meaning}`}
                            className={`group inline-flex flex-col items-center rounded-md px-1 py-1 transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#CCFBF1] text-[#0F172A] ring-1 ring-[#0F766E]'
                                : highlightUnfamiliar && unfamiliar
                                  ? 'border-b-2 border-amber-400 bg-amber-50/90 text-[#0F172A] hover:bg-amber-100'
                                  : 'text-[#0F172A] hover:bg-slate-100'
                            }`}
                          >
                            {showPinyin && (
                              <span
                                className={`mb-1 font-mono text-[11px] leading-none ${
                                  highlightUnfamiliar && unfamiliar
                                    ? 'font-medium text-amber-800'
                                    : 'text-slate-500 group-hover:text-[#0F766E]'
                                }`}
                              >
                                {tok.pinyin}
                              </span>
                            )}
                            <span className="font-hanzi text-2xl leading-tight font-medium">
                              {tok.text}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Sentence Audio & Individual Translation Controls */}
                    <div className="flex shrink-0 items-center gap-1 pt-1">
                      <button
                        type="button"
                        onClick={() => void handleSpeakSentence(sentence.id, plainChinese)}
                        aria-label={`Listen to sentence ${idx + 1}`}
                        title="Listen to sentence"
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                          isSpeaking
                            ? 'border-[#0F766E] bg-[#0F766E] text-white'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-[#0F766E] hover:text-[#0F766E]'
                        }`}
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedSentenceIds((prev) => ({
                            ...prev,
                            [sentence.id]: !prev[sentence.id],
                          }))
                        }
                        aria-label={`Toggle English translation for sentence ${idx + 1}`}
                        aria-pressed={isTransVisible}
                        title="Toggle sentence translation"
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                          isTransVisible
                            ? 'border-[#0F172A] bg-[#0F172A] text-white'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-[#0F172A]'
                        }`}
                      >
                        <Languages className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {isTransVisible && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {sentence.english}
                    </p>
                  )}
                </article>
              );
            })}
          </div>

          {/* Comprehension Questions */}
          <div className="mt-6 border-t border-slate-200 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="font-editorial text-lg font-bold text-[#0F172A]">
                  Comprehension Check
                </h4>
                <p className="mt-0.5 text-xs text-slate-600">
                  Answer all {activeReading.questions.length} questions to mark this reading
                  complete.
                </p>
              </div>

              {quizSubmitted && (
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                  <CheckCircle2 className="h-4 w-4" />
                  Score: {quizScore}/{activeReading.questions.length}
                </div>
              )}
            </div>

            <div className="mt-4 space-y-4">
              {activeReading.questions.map((q, qIdx) => {
                const chosen = selectedAnswers[q.id];
                const isCorrect = chosen === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5"
                  >
                    <div className="text-sm font-semibold text-[#0F172A]">
                      {qIdx + 1}. {q.question}
                    </div>

                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = chosen === optIdx;
                        const isRightOption = optIdx === q.correctIndex;

                        let styleClass =
                          'border-slate-200 bg-white text-slate-700 hover:border-slate-400';
                        if (quizSubmitted) {
                          if (isRightOption) {
                            styleClass =
                              'border-emerald-300 bg-emerald-50 text-emerald-950 font-semibold';
                          } else if (isPicked && !isRightOption) {
                            styleClass = 'border-rose-300 bg-rose-50 text-rose-950';
                          }
                        } else if (isPicked) {
                          styleClass =
                            'border-[#0F766E] bg-[#F0FDFA] text-[#0F172A] font-semibold';
                        }

                        return (
                          <button
                            key={`${q.id}-opt-${optIdx}`}
                            type="button"
                            onClick={() => {
                              setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                              if (quizSubmitted) setQuizSubmitted(false);
                            }}
                            aria-pressed={isPicked}
                            className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer ${styleClass}`}
                          >
                            <span>{opt}</span>
                            {quizSubmitted && isRightOption && (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                            )}
                            {quizSubmitted && isPicked && !isRightOption && (
                              <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-600" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <p
                        className={`mt-3 text-xs leading-relaxed ${
                          isCorrect ? 'text-[#0F766E]' : 'text-slate-700'
                        }`}
                      >
                        {isCorrect ? 'Correct — ' : 'Explanation — '}
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={!allQuestionsAnswered}
                onClick={handleSubmitQuiz}
                className="rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#115E59] disabled:cursor-not-allowed disabled:bg-slate-300 cursor-pointer"
              >
                Check Comprehension Answers
              </button>
              {quizSubmitted && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Retake Quiz
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Clickable Word Inspector & Unfamiliar Vocabulary Tracker */}
        <aside
          aria-label="Vocabulary inspector and unfamiliar words"
          className="bg-[#F8FAFC] p-5 sm:p-6 lg:col-span-4"
        >
          <div className="lg:sticky lg:top-20">
            {/* Selected Word Inspector */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-[#0F172A]">Word Inspector</span>
              <span>Click any word in the story</span>
            </div>

            {selectedToken ? (
              <div className="mt-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-hanzi text-3xl font-bold text-[#0F172A]">
                      {selectedToken.text}
                    </div>
                    <div className="mt-1 font-mono text-sm font-medium text-[#0F766E]">
                      {selectedToken.pinyin}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void speakMandarin(selectedToken.text, 0.9)}
                    aria-label={`Pronounce ${selectedToken.text}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Listen
                  </button>
                </div>

                <div className="mt-3 text-sm font-medium text-slate-800">
                  {selectedToken.meaning}
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{formatHskBandLabel(selectedToken.hsk)}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      selectedTokenUnfamiliar
                        ? 'font-semibold text-amber-700'
                        : 'font-semibold text-[#0F766E]'
                    }
                  >
                    {selectedTokenUnfamiliar ? 'Unfamiliar' : 'Familiar / Known'}
                  </span>
                </div>

                {/* Mark Known / Unfamiliar + Save */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedTokenUnfamiliar ? (
                    <button
                      type="button"
                      onClick={() => handleMarkWordKnown(selectedToken.text)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0F766E] px-3 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#115E59] cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Mark as Known
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleMarkWordUnfamiliar(selectedToken.text)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900 whitespace-nowrap hover:bg-amber-100 cursor-pointer"
                    >
                      <Highlighter className="h-3.5 w-3.5" />
                      Flag Unfamiliar
                    </button>
                  )}

                  {selectedTokenChars.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        if (selectedTokenChars.length === 1) {
                          onToggleSave(selectedTokenChars[0]);
                        } else {
                          onAddSavedChars(selectedTokenChars);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] whitespace-nowrap hover:bg-slate-50 cursor-pointer"
                    >
                      {selectedTokenChars.every((ch) => savedCharSet.has(ch)) ? (
                        <>
                          <BookmarkCheck className="h-3.5 w-3.5 text-[#0F766E]" />
                          In Vault
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-3.5 w-3.5" />
                          Save
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* Character-level stroke links */}
                {selectedTokenChars.length > 0 && (
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <div className="text-[11px] font-medium text-slate-500">
                      Inspect Character Stroke Order
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selectedTokenChars.map((ch) => (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => onOpenChar(ch)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-hanzi text-sm font-semibold text-[#0F172A] hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer"
                        >
                          {ch}
                          <BookOpen className="h-3 w-3 text-slate-400" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="mt-3 text-xs text-slate-500">
                Select any highlighted or familiar word in the story to inspect its Pinyin,
                definition, and HSK band.
              </p>
            )}
          </div>

          {/* Unfamiliar Vocabulary List */}
          <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-bold text-[#0F172A]">
                Unfamiliar Words ({coverage.unfamiliarUniqueWords})
              </h4>
              <span className="font-mono text-[11px] text-[#0F766E] tabular-nums">
                {coverage.knownPercentage}% known
              </span>
            </div>

            {/* Coverage Bar */}
            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#0F766E] transition-all"
                style={{ width: `${coverage.knownPercentage}%` }}
              />
            </div>

            {coverage.unfamiliarTokens.length === 0 ? (
              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                You know 100% of the vocabulary in this passage at your current mastery setting. Try
                stepping up to the next HSK band!
              </p>
            ) : (
              <>
                <div className="mt-3 max-h-64 divide-y divide-slate-100 overflow-y-auto">
                  {coverage.unfamiliarTokens.map((tok) => (
                    <div
                      key={tok.text}
                      className="flex items-center justify-between gap-2 py-2 text-xs"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedToken(tok);
                          void speakMandarin(tok.text, 0.9);
                        }}
                        className="min-w-0 flex-1 text-left cursor-pointer"
                      >
                        <div className="flex items-baseline gap-2">
                          <span className="font-hanzi text-sm font-bold text-[#0F172A]">
                            {tok.text}
                          </span>
                          <span className="font-mono text-[11px] text-[#0F766E]">{tok.pinyin}</span>
                        </div>
                        <div className="truncate text-[11px] text-slate-500">{tok.meaning}</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMarkWordKnown(tok.text)}
                        aria-label={`Mark ${tok.text} as known`}
                        className="shrink-0 rounded-md border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-600 hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer"
                      >
                        Know
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleSaveUnfamiliarToVault}
                  className="mt-3 w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer"
                >
                  Save Unfamiliar Words to Vault
                </button>
                {vaultSavedFeedback && (
                  <p className="mt-2 text-[11px] font-medium text-[#0F766E]">
                    {vaultSavedFeedback}
                  </p>
                )}
              </>
            )}

            <button
              type="button"
              onClick={() =>
                onPracticePassage(
                  activeReading.sentences.map((s) => sentenceTokensToChinese(s.tokens)).join('')
                )
              }
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0F172A] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 cursor-pointer"
            >
              <PenLine className="h-3.5 w-3.5" />
              Practice Writing This Passage
            </button>
          </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
