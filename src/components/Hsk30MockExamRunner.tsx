import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  Flag,
  Headphones,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Send,
  Square,
  Volume2,
} from 'lucide-react';
import type {
  Hsk30MockTest,
  MockSection,
  MockTestAnswers,
} from '../data/hsk30MockTypes';
import {
  clearMockDraft,
  loadMockDraft,
  saveMockDraft,
} from '../utils/hsk30MockEngine';
import {
  getSpeechState,
  speakMandarin,
  stopMandarinAudio,
  subscribeSpeechState,
  type SpeechState,
} from '../utils/speech';

export type MockExamMode = 'timed' | 'study';

interface Hsk30MockExamRunnerProps {
  test: Hsk30MockTest;
  initialMode: MockExamMode;
  onExit: () => void;
  onSubmit: (answers: MockTestAnswers) => void;
}

type RunnerTab = MockSection | 'speaking';

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function Hsk30MockExamRunner({
  test,
  initialMode,
  onExit,
  onSubmit,
}: Hsk30MockExamRunnerProps) {
  const [mode, setMode] = useState<MockExamMode>(initialMode);
  const [answers, setAnswers] = useState<MockTestAnswers>(() => loadMockDraft(test.id));
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<RunnerTab>('listening');
  const [flaggedIds, setFlaggedIds] = useState<Set<string>>(() => new Set());
  const [secondsLeft, setSecondsLeft] = useState<number>(test.spec.durationMinutes * 60);
  const [timerPaused, setTimerPaused] = useState<boolean>(initialMode === 'study');
  const [showPinyin, setShowPinyin] = useState<boolean>(
    test.spec.showPinyinInExam || initialMode === 'study'
  );
  const [revealedScripts, setRevealedScripts] = useState<Set<string>>(() => new Set());
  const [playCounts, setPlayCounts] = useState<Record<string, number>>({});
  const [confirmSubmit, setConfirmSubmit] = useState<boolean>(false);
  const [revealedSpeakingModels, setRevealedSpeakingModels] = useState<Set<number>>(
    () => new Set()
  );
  const navigatorContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeTab === 'speaking') return;
    const container = navigatorContainerRef.current;
    if (!container) return;
    const activeBtn = container.querySelector<HTMLButtonElement>('[data-current="true"]');
    if (activeBtn) {
      activeBtn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [currentIndex, activeTab]);
  const [speechState, setSpeechState] = useState<SpeechState>(getSpeechState);

  useEffect(() => subscribeSpeechState(setSpeechState), []);

  // Stop audio cleanly on unmount or question change
  useEffect(() => {
    return () => {
      stopMandarinAudio();
    };
  }, []);

  // Persist draft answers locally so progress survives refreshes
  useEffect(() => {
    saveMockDraft(test.id, answers);
  }, [test.id, answers]);

  // Countdown timer in Timed mode
  useEffect(() => {
    if (mode !== 'timed' || timerPaused) return;
    if (secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, timerPaused, secondsLeft]);

  const currentQuestion = test.questions[currentIndex] ?? test.questions[0];

  const sectionRanges = useMemo(() => {
    const map: Record<MockSection, { start: number; count: number; answered: number }> = {
      listening: { start: -1, count: 0, answered: 0 },
      reading: { start: -1, count: 0, answered: 0 },
      writing: { start: -1, count: 0, answered: 0 },
    };
    test.questions.forEach((q, idx) => {
      const slot = map[q.section];
      if (slot.start === -1) slot.start = idx;
      slot.count += 1;
      if ((answers[q.id] ?? '').trim().length > 0) {
        slot.answered += 1;
      }
    });
    return map;
  }, [test.questions, answers]);

  const answeredCount = useMemo(
    () =>
      test.questions.reduce(
        (acc, q) => acc + ((answers[q.id] ?? '').trim().length > 0 ? 1 : 0),
        0
      ),
    [test.questions, answers]
  );

  const unansweredCount = test.questions.length - answeredCount;

  const setQuestionAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setConfirmSubmit(false);
  };

  const jumpToQuestion = (idx: number) => {
    if (idx < 0 || idx >= test.questions.length) return;
    stopMandarinAudio();
    setCurrentIndex(idx);
    setActiveTab(test.questions[idx].section);
  };

  const handleSelectSectionTab = (tab: RunnerTab) => {
    stopMandarinAudio();
    setActiveTab(tab);
    if (tab !== 'speaking') {
      const start = sectionRanges[tab].start;
      if (start >= 0 && currentQuestion.section !== tab) {
        setCurrentIndex(start);
      }
    }
  };

  const handlePlayAudio = (text: string, rate: number, questionId: string) => {
    setPlayCounts((prev) => ({ ...prev, [questionId]: (prev[questionId] ?? 0) + 1 }));
    void speakMandarin(text, rate);
  };

  const toggleFlag = (questionId: string) => {
    setFlaggedIds((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) next.delete(questionId);
      else next.add(questionId);
      return next;
    });
  };

  const handleRequestSubmit = () => {
    if (unansweredCount > 0 && !confirmSubmit) {
      setConfirmSubmit(true);
      return;
    }
    stopMandarinAudio();
    clearMockDraft(test.id);
    onSubmit(answers);
  };

  // Sentence-order chunk builder helper for current question
  const currentOrderTokens = currentQuestion.orderTokens ?? [];
  const currentUserValue = answers[currentQuestion.id] ?? '';

  const usedTokenIndices = useMemo(() => {
    if (currentQuestion.kind !== 'sentence-order') return [] as number[];
    // Reconstruct which token indices are currently placed in order from the answer string
    let remaining = currentUserValue;
    const indices: number[] = [];
    const available = new Set(currentOrderTokens.map((_, i) => i));
    while (remaining.length > 0) {
      let matched = false;
      for (const idx of available) {
        const tok = currentOrderTokens[idx];
        if (remaining.startsWith(tok)) {
          indices.push(idx);
          available.delete(idx);
          remaining = remaining.slice(tok.length);
          matched = true;
          break;
        }
      }
      if (!matched) break;
    }
    return indices;
  }, [currentQuestion.kind, currentOrderTokens, currentUserValue]);

  const handleAppendToken = (idx: number) => {
    const token = currentOrderTokens[idx];
    if (!token) return;
    setQuestionAnswer(currentQuestion.id, `${currentUserValue}${token}`);
  };

  const handleRemovePlacedToken = (positionInBuilt: number) => {
    const nextIndices = usedTokenIndices.filter((_, pos) => pos !== positionInBuilt);
    const nextText = nextIndices.map((idx) => currentOrderTokens[idx]).join('');
    setQuestionAnswer(currentQuestion.id, nextText);
  };

  const isPlayingCurrent =
    speechState.status === 'playing' &&
    Boolean(currentQuestion.audioScript) &&
    speechState.activeText === currentQuestion.audioScript?.trim();

  const canShowPinyin =
    test.spec.showPinyinInExam || (mode === 'study' && showPinyin);

  return (
    <div className="flex flex-col">
      {/* Sticky Exam Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#F8FAFC] px-5 py-3.5 sm:px-7">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              stopMandarinAudio();
              onExit();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Catalog
          </button>
          <div className="min-w-0">
            <div className="truncate font-editorial text-sm font-bold text-[#0F172A] sm:text-base">
              {test.spec.label} Mock Test {String(test.testNumber).padStart(2, '0')} · {test.title}
            </div>
            <div className="font-mono text-[11px] text-slate-500 tabular-nums">
              {answeredCount}/{test.questions.length} answered · Pass {test.spec.passScore}/
              {test.spec.maxScore}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Exam vs Study Mode Switch */}
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs">
            <button
              type="button"
              onClick={() => {
                setMode('timed');
                setTimerPaused(false);
                if (!test.spec.showPinyinInExam) setShowPinyin(false);
              }}
              className={`rounded-md px-2.5 py-1 font-semibold whitespace-nowrap cursor-pointer ${
                mode === 'timed' ? 'bg-[#0F172A] text-white' : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              Timed Exam
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('study');
                setTimerPaused(true);
              }}
              className={`rounded-md px-2.5 py-1 font-semibold whitespace-nowrap cursor-pointer ${
                mode === 'study' ? 'bg-[#0F766E] text-white' : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              Study Mode
            </button>
          </div>

          {/* Pinyin toggle (always on for HSK 1; optional in Study Mode for HSK 2–3) */}
          {mode === 'study' && !test.spec.showPinyinInExam && (
            <button
              type="button"
              onClick={() => setShowPinyin((p) => !p)}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                showPinyin
                  ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {showPinyin ? 'Pinyin: On' : 'Pinyin: Off'}
            </button>
          )}

          {/* Countdown Timer */}
          {mode === 'timed' && (
            <div
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums ${
                secondsLeft < 300
                  ? 'border-rose-300 bg-rose-50 text-rose-700'
                  : 'border-slate-200 bg-white text-[#0F172A]'
              }`}
            >
              <Clock className="h-3.5 w-3.5 text-slate-500" />
              <span>{formatClock(secondsLeft)}</span>
              <button
                type="button"
                onClick={() => setTimerPaused((p) => !p)}
                aria-label={timerPaused ? 'Resume timer' : 'Pause timer'}
                className="text-slate-500 hover:text-[#0F766E] cursor-pointer"
              >
                {timerPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Section Tabs Strip */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-200 bg-white px-5 py-2.5 sm:px-7">
        {(
          [
            { id: 'listening', label: 'Listening · 听力', count: sectionRanges.listening.count },
            { id: 'reading', label: 'Reading · 阅读', count: sectionRanges.reading.count },
            ...(sectionRanges.writing.count > 0
              ? [{ id: 'writing' as const, label: 'Writing · 书写', count: sectionRanges.writing.count }]
              : []),
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.id;
          const info = sectionRanges[tab.id];
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectSectionTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                active
                  ? 'bg-[#0F766E] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  active ? 'text-teal-100' : 'text-slate-500'
                }`}
              >
                {info.answered}/{info.count}
              </span>
            </button>
          );
        })}

        {test.speakingPrompts && test.speakingPrompts.length > 0 && (
          <button
            type="button"
            onClick={() => handleSelectSectionTab('speaking')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeTab === 'speaking'
                ? 'bg-[#0F172A] text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Mic className="h-3.5 w-3.5" />
            <span>HSKK Speaking ({test.speakingPrompts.length})</span>
          </button>
        )}
      </div>

      {/* Main Content Area: Either Speaking Companion OR Two-Zone Exam Stage */}
      {activeTab === 'speaking' && test.speakingPrompts ? (
        <div className="p-5 sm:p-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-[#0F766E]">
              Enforced HSK 3.0 Companion Requirement · HSKK Elementary (初级口试)
            </p>
            <h2 className="mt-1 font-editorial text-xl font-bold text-[#0F172A]">
              Speaking Practice Companion · Mock Test {String(test.testNumber).padStart(2, '0')}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Official HSK 3 registration pairs with HSKK Elementary. Listen to each prompt,
              practice speaking aloud, and reveal the model answer to check tones and phrasing.
            </p>
          </div>

          <div className="mt-6 space-y-5">
            {test.speakingPrompts.map((prompt, idx) => {
              const revealed = revealedSpeakingModels.has(idx);
              return (
                <div
                  key={prompt.part}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#0F766E]">
                      {prompt.partLabel}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void speakMandarin(prompt.audioPrompt, 0.9)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#115E59] whitespace-nowrap cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" /> Play Prompt
                      </button>
                      <button
                        type="button"
                        onClick={() => void speakMandarin(prompt.audioPrompt, 0.7)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                      >
                        Slow
                      </button>
                    </div>
                  </div>

                  <p className="mt-2 text-xs text-slate-600">{prompt.instruction}</p>

                  <div className="mt-3 rounded-lg border border-slate-200 bg-white p-4">
                    <div className="font-hanzi text-base font-medium text-[#0F172A]">
                      {prompt.audioPrompt}
                    </div>
                    <div className="mt-1 font-mono text-xs text-slate-500">{prompt.pinyin}</div>
                    <div className="mt-1 text-xs text-slate-600">{prompt.english}</div>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedSpeakingModels((prev) => {
                          const next = new Set(prev);
                          if (next.has(idx)) next.delete(idx);
                          else next.add(idx);
                          return next;
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
                    >
                      {revealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      {revealed ? 'Hide Model Response' : 'Show Model Response'}
                    </button>
                  </div>

                  {revealed && (
                    <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50/50 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-emerald-800">
                          Reference Model Response
                        </span>
                        <button
                          type="button"
                          onClick={() => void speakMandarin(prompt.modelAnswer, 0.9)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:underline cursor-pointer"
                        >
                          <Volume2 className="h-3.5 w-3.5" /> Listen to Model
                        </button>
                      </div>
                      <p className="mt-1.5 font-hanzi text-sm font-medium text-[#0F172A]">
                        {prompt.modelAnswer}
                      </p>
                      <p className="mt-1 font-mono text-xs text-slate-600">
                        {prompt.modelAnswerPinyin}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => setActiveTab(currentQuestion.section)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Return to Written Exam ({answeredCount}/
              {test.questions.length})
            </button>

            <div className="flex flex-col items-stretch gap-2 sm:items-end">
              {confirmSubmit && unansweredCount > 0 && (
                <p className="text-xs font-medium text-amber-800">
                  {unansweredCount} written question{unansweredCount === 1 ? '' : 's'} still
                  unanswered. Click again to grade now.
                </p>
              )}
              <button
                type="button"
                onClick={handleRequestSubmit}
                data-testid="speaking-submit-exam"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer transition-colors"
              >
                {confirmSubmit ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Confirm &amp; Grade Exam
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" /> Submit &amp; Grade Exam
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Zone (8 cols): Interactive Question Stage */}
          <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-8 lg:border-r lg:border-slate-200">
            <div>
              {/* Question Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <div className="font-mono text-xs font-semibold text-[#0F766E]">
                    Question {currentQuestion.number} of {test.questions.length} ·{' '}
                    {currentQuestion.partTitle}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{currentQuestion.partInstructions}</p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleFlag(currentQuestion.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                    flaggedIds.has(currentQuestion.id)
                      ? 'border-amber-400 bg-amber-50 text-amber-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Flag className="h-3.5 w-3.5" />
                  {flaggedIds.has(currentQuestion.id) ? 'Flagged' : 'Flag'}
                </button>
              </div>

              {/* Listening Audio Bar */}
              {currentQuestion.audioScript && (
                <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F172A] text-[#2DD4BF]">
                        <Headphones className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#0F172A]">
                          Mandarin Exam Audio
                        </div>
                        <div className="font-mono text-[11px] text-slate-500 tabular-nums">
                          Played {playCounts[currentQuestion.id] ?? 0}× · Official HSK plays twice
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {isPlayingCurrent ? (
                        <button
                          type="button"
                          onClick={stopMandarinAudio}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700 whitespace-nowrap cursor-pointer"
                        >
                          <Square className="h-3.5 w-3.5" /> Stop
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            handlePlayAudio(
                              currentQuestion.audioScript || '',
                              0.9,
                              currentQuestion.id
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#115E59] whitespace-nowrap cursor-pointer"
                        >
                          <Volume2 className="h-3.5 w-3.5" /> Play Audio
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          handlePlayAudio(
                            currentQuestion.audioScript || '',
                            0.72,
                            currentQuestion.id
                          )
                        }
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                      >
                        Slow 0.72×
                      </button>
                    </div>
                  </div>

                  {/* Study-mode optional transcript reveal */}
                  {mode === 'study' && (
                    <div className="mt-3 border-t border-slate-200 pt-3">
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedScripts((prev) => {
                            const next = new Set(prev);
                            if (next.has(currentQuestion.id)) next.delete(currentQuestion.id);
                            else next.add(currentQuestion.id);
                            return next;
                          })
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
                      >
                        {revealedScripts.has(currentQuestion.id) ? (
                          <EyeOff className="h-3.5 w-3.5" />
                        ) : (
                          <Eye className="h-3.5 w-3.5" />
                        )}
                        {revealedScripts.has(currentQuestion.id)
                          ? 'Hide Audio Transcript'
                          : 'Peek Transcript (Study Mode)'}
                      </button>

                      {revealedScripts.has(currentQuestion.id) && (
                        <div className="mt-2 rounded-lg bg-white p-3 border border-slate-200">
                          <p className="whitespace-pre-line font-hanzi text-sm leading-relaxed text-[#0F172A]">
                            {currentQuestion.audioScript}
                          </p>
                          {canShowPinyin && currentQuestion.audioPinyin && (
                            <p className="mt-1 whitespace-pre-line font-mono text-xs text-slate-500">
                              {currentQuestion.audioPinyin}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Prompt Body */}
              <div className="mt-6">
                <div className="whitespace-pre-line font-hanzi text-lg font-medium leading-relaxed text-[#0F172A] sm:text-xl">
                  {currentQuestion.prompt}
                </div>
                {canShowPinyin && currentQuestion.promptPinyin && (
                  <div className="mt-1.5 whitespace-pre-line font-mono text-xs text-slate-500 sm:text-sm">
                    {currentQuestion.promptPinyin}
                  </div>
                )}

                {currentQuestion.subQuestion && (
                  <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3">
                    <div className="font-hanzi text-base font-semibold text-[#0F172A]">
                      {currentQuestion.subQuestion}
                    </div>
                    {canShowPinyin && currentQuestion.subQuestionPinyin && (
                      <div className="mt-1 font-mono text-xs text-slate-500">
                        {currentQuestion.subQuestionPinyin}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Answer Input Control by Question Kind */}
              <div className="mt-6">
                {(currentQuestion.kind === 'true-false' ||
                  currentQuestion.kind === 'single-choice') &&
                  currentQuestion.options && (
                    <div
                      role="radiogroup"
                      aria-label={`Options for question ${currentQuestion.number}`}
                      className={`grid gap-3 ${
                        currentQuestion.kind === 'true-false'
                          ? 'grid-cols-1 sm:grid-cols-2'
                          : 'grid-cols-1'
                      }`}
                    >
                      {currentQuestion.options.map((opt) => {
                        const selected = currentUserValue === opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => setQuestionAnswer(currentQuestion.id, opt.key)}
                            className={`flex items-start gap-3.5 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                              selected
                                ? 'border-[#0F766E] bg-[#F0FDFA] ring-1 ring-[#0F766E]'
                                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                                selected
                                  ? 'bg-[#0F766E] text-white'
                                  : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {opt.key}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="font-hanzi text-base font-medium text-[#0F172A]">
                                {opt.text}
                              </div>
                              {canShowPinyin && opt.pinyin && (
                                <div className="mt-0.5 font-mono text-xs text-slate-500">
                                  {opt.pinyin}
                                </div>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                {currentQuestion.kind === 'sentence-order' && (
                  <div className="space-y-4">
                    {/* Answer Assembly Tray */}
                    <div className="rounded-xl border border-slate-300 bg-[#F8FAFC] p-4">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-medium text-slate-500">
                          Your Assembled Sentence (click placed tiles to remove)
                        </span>
                        {currentUserValue && (
                          <button
                            type="button"
                            onClick={() => setQuestionAnswer(currentQuestion.id, '')}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-rose-700 cursor-pointer"
                          >
                            <RotateCcw className="h-3 w-3" /> Clear
                          </button>
                        )}
                      </div>

                      <div className="mt-3 flex min-h-[48px] flex-wrap items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white p-2.5">
                        {usedTokenIndices.length > 0 ? (
                          usedTokenIndices.map((tokIdx, pos) => (
                            <button
                              key={`${tokIdx}-${pos}`}
                              type="button"
                              onClick={() => handleRemovePlacedToken(pos)}
                              className="rounded-lg border border-[#0F766E] bg-[#F0FDFA] px-3 py-1.5 font-hanzi text-base font-medium text-[#0F172A] hover:bg-rose-50 hover:border-rose-300 cursor-pointer"
                            >
                              {currentOrderTokens[tokIdx]}
                            </button>
                          ))
                        ) : (
                          <span className="px-1 text-xs text-slate-400">
                            Tap the scrambled chunks below in order, or type directly...
                          </span>
                        )}
                      </div>

                      {/* Scrambled Word Bank */}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {currentOrderTokens.map((tok, idx) => {
                          const used = usedTokenIndices.includes(idx);
                          return (
                            <button
                              key={`${tok}-${idx}`}
                              type="button"
                              disabled={used}
                              data-testid={`order-token-${idx}`}
                              onClick={() => handleAppendToken(idx)}
                              className={`rounded-lg border px-3.5 py-2 font-hanzi text-base font-medium transition-colors ${
                                used
                                  ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                                  : 'border-slate-300 bg-white text-[#0F172A] hover:border-[#0F766E] hover:bg-[#F0FDFA] cursor-pointer'
                              }`}
                            >
                              {tok}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Synchronized Direct Mandarin Text Input */}
                    <div>
                      <label
                        htmlFor={`order-input-${currentQuestion.id}`}
                        className="block text-xs font-medium text-slate-600"
                      >
                        Or type/edit your complete Mandarin sentence directly:
                      </label>
                      <input
                        id={`order-input-${currentQuestion.id}`}
                        type="text"
                        value={currentUserValue}
                        onChange={(e) => setQuestionAnswer(currentQuestion.id, e.target.value)}
                        placeholder="输入完整中文句子..."
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-hanzi text-base text-[#0F172A] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/15"
                      />
                    </div>
                  </div>
                )}

                {currentQuestion.kind === 'hanzi-write' && (
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-medium text-slate-600">
                        Required Pinyin Cue (HSK 3.0 Level {test.level} Handwriting Syllabus)
                      </span>
                      <span className="font-mono text-lg font-bold text-[#0F766E]">
                        {currentQuestion.targetPinyinCue}
                      </span>
                    </div>
                    <div className="mt-4">
                      <label
                        htmlFor={`hanzi-input-${currentQuestion.id}`}
                        className="block text-xs font-medium text-slate-600"
                      >
                        Type the missing Hanzi character:
                      </label>
                      <input
                        id={`hanzi-input-${currentQuestion.id}`}
                        type="text"
                        value={currentUserValue}
                        onChange={(e) => setQuestionAnswer(currentQuestion.id, e.target.value)}
                        placeholder="输入汉字..."
                        className="mt-1.5 w-full max-w-xs rounded-xl border border-slate-300 bg-white px-4 py-3 font-hanzi text-2xl font-medium text-[#0F172A] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/15"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Prev / Next Controls */}
            <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-200 pt-5">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => jumpToQuestion(currentIndex - 1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </button>

              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {currentIndex + 1} / {test.questions.length}
              </span>

              {currentIndex < test.questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => jumpToQuestion(currentIndex + 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F766E] whitespace-nowrap cursor-pointer"
                >
                  Next Question <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRequestSubmit}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] whitespace-nowrap cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" /> Submit Exam
                </button>
              )}
            </div>
          </div>

          {/* Right Zone (4 cols): Question Navigator & Submit Deck */}
          <aside className="flex flex-col justify-between bg-[#F8FAFC] p-5 sm:p-6 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-editorial text-sm font-bold text-[#0F172A]">
                  Answer Sheet Navigator
                </h3>
                <span className="font-mono text-xs text-[#0F766E] tabular-nums">
                  {answeredCount}/{test.questions.length}
                </span>
              </div>

              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-[#0F766E] transition-all"
                  style={{
                    width: `${Math.round((answeredCount / test.questions.length) * 100)}%`,
                  }}
                />
              </div>

              {/* Compact Legend */}
              <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-[10px] text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#0F172A]" /> Current
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#0F766E]" /> Answered
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm border border-amber-500 bg-amber-100" />{' '}
                  Flagged
                </span>
              </div>

              {/* Sectioned Question Grid */}
              <div
                ref={navigatorContainerRef}
                className="mt-4 max-h-[380px] space-y-4 overflow-y-auto pr-1"
              >
                {(['listening', 'reading', 'writing'] as MockSection[]).map((sec) => {
                  const range = sectionRanges[sec];
                  if (range.count === 0) return null;
                  const label =
                    sec === 'listening'
                      ? 'Listening'
                      : sec === 'reading'
                        ? 'Reading'
                        : 'Writing';
                  return (
                    <div key={sec}>
                      <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-slate-500">
                        <span>{label}</span>
                        <span className="tabular-nums">
                          {range.answered}/{range.count}
                        </span>
                      </div>
                      <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-6 lg:grid-cols-5">
                        {test.questions
                          .slice(range.start, range.start + range.count)
                          .map((q, offset) => {
                            const absIdx = range.start + offset;
                            const isCurrent = absIdx === currentIndex;
                            const isAnswered = (answers[q.id] ?? '').trim().length > 0;
                            const isFlagged = flaggedIds.has(q.id);
                            return (
                              <button
                                key={q.id}
                                type="button"
                                data-current={isCurrent ? 'true' : undefined}
                                onClick={() => jumpToQuestion(absIdx)}
                                aria-label={`Go to question ${q.number}`}
                                className={`h-8 rounded-md font-mono text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
                                  isCurrent
                                    ? 'bg-[#0F172A] text-white'
                                    : isFlagged
                                      ? 'border border-amber-400 bg-amber-100 text-amber-900'
                                      : isAnswered
                                        ? 'bg-[#0F766E] text-white hover:bg-[#115E59]'
                                        : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-400'
                                }`}
                              >
                                {q.number}
                              </button>
                            );
                          })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Submit & Inline Confirmation */}
            <div className="mt-6 border-t border-slate-200 pt-4">
              {confirmSubmit && unansweredCount > 0 && (
                <div className="mb-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
                  <p className="font-semibold">
                    {unansweredCount} question{unansweredCount === 1 ? '' : 's'} still unanswered.
                  </p>
                  <p className="mt-0.5 text-amber-800">
                    Click Confirm Submit below to grade now, or finish remaining items.
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={handleRequestSubmit}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-3 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer transition-colors"
              >
                {confirmSubmit ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Confirm &amp; Grade Exam
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" /> Submit &amp; Grade Exam
                  </>
                )}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
