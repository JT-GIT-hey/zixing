import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  FileEdit,
  Headphones,
  Mic,
  PenLine,
  Play,
  RotateCcw,
} from 'lucide-react';
import type {
  Hsk30Level,
  Hsk30MockTest,
  MockTestAnswers,
  MockTestGradeResult,
  SavedMockResult,
} from '../data/hsk30MockTypes';
import {
  HSK30_EXAM_SPECS,
  clearMockDraft,
  getHsk30MockTest,
  getMockTestSummaries,
  gradeHsk30MockTest,
  loadMockDraft,
  loadSavedMockResults,
  saveMockResult,
} from '../utils/hsk30MockEngine';
import { stopMandarinAudio } from '../utils/speech';
import { Hsk30MockExamRunner, type MockExamMode } from './Hsk30MockExamRunner';
import { Hsk30MockResultsView } from './Hsk30MockResultsView';

interface Hsk30MockExamViewProps {
  selectedLevel: Hsk30Level;
  onSelectLevel: (level: Hsk30Level) => void;
  onOpenChar: (char: string) => void;
}

type ScreenState = 'catalog' | 'runner' | 'results';
type StatusFilter = 'all' | 'not-started' | 'in-progress' | 'passed';

const LEVELS: Hsk30Level[] = [1, 2, 3];

export function Hsk30MockExamView({
  selectedLevel,
  onSelectLevel,
  onOpenChar,
}: Hsk30MockExamViewProps) {
  const [screen, setScreen] = useState<ScreenState>('catalog');
  const [activeTest, setActiveTest] = useState<Hsk30MockTest | null>(null);
  const [examMode, setExamMode] = useState<MockExamMode>('timed');
  const [latestGrade, setLatestGrade] = useState<MockTestGradeResult | null>(null);
  const [savedResults, setSavedResults] = useState<Record<string, SavedMockResult>>(
    () => loadSavedMockResults()
  );
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [draftRevision, setDraftRevision] = useState(0);

  const spec = HSK30_EXAM_SPECS[selectedLevel];
  const summaries = useMemo(() => getMockTestSummaries(selectedLevel), [selectedLevel]);

  // Refresh saved drafts count whenever returning to catalog or switching level
  const draftCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const s of summaries) {
      const draft = loadMockDraft(s.id);
      const answered = Object.values(draft).filter((v) => v && v.trim().length > 0).length;
      if (answered > 0) counts[s.id] = answered;
    }
    return counts;
  }, [summaries, draftRevision, screen]);

  useEffect(() => {
    setStatusFilter('all');
  }, [selectedLevel]);

  useEffect(() => {
    return () => {
      stopMandarinAudio();
    };
  }, []);

  const levelStats = useMemo(() => {
    let passed = 0;
    let attempted = 0;
    let inProgress = 0;
    let scoreSum = 0;
    for (const s of summaries) {
      const res = savedResults[s.id];
      if (res) {
        attempted += 1;
        scoreSum += res.bestScore;
        if (res.passed) passed += 1;
      }
      if ((draftCounts[s.id] ?? 0) > 0) {
        inProgress += 1;
      }
    }
    const avgBest = attempted > 0 ? Math.round(scoreSum / attempted) : null;
    return { passed, attempted, inProgress, avgBest };
  }, [summaries, savedResults, draftCounts]);

  const filteredSummaries = useMemo(() => {
    return summaries.filter((s) => {
      const res = savedResults[s.id];
      const hasDraft = (draftCounts[s.id] ?? 0) > 0;
      if (statusFilter === 'passed') return Boolean(res?.passed);
      if (statusFilter === 'in-progress') return hasDraft;
      if (statusFilter === 'not-started') return !res && !hasDraft;
      return true;
    });
  }, [summaries, savedResults, draftCounts, statusFilter]);

  const handleStartTest = (testNumber: number, mode: MockExamMode) => {
    stopMandarinAudio();
    const test = getHsk30MockTest(selectedLevel, testNumber);
    setActiveTest(test);
    setExamMode(mode);
    setLatestGrade(null);
    setScreen('runner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitRunner = () => {
    stopMandarinAudio();
    setScreen('catalog');
    setDraftRevision((r) => r + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitExam = (answers: MockTestAnswers) => {
    if (!activeTest) return;
    stopMandarinAudio();
    const grade = gradeHsk30MockTest(activeTest, answers);
    const updated = saveMockResult(grade);
    setSavedResults(updated);
    setLatestGrade(grade);
    setScreen('results');
    setDraftRevision((r) => r + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetake = () => {
    if (!activeTest) return;
    stopMandarinAudio();
    clearMockDraft(activeTest.id);
    setLatestGrade(null);
    setScreen('runner');
    setDraftRevision((r) => r + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCatalog = () => {
    stopMandarinAudio();
    setScreen('catalog');
    setActiveTest(null);
    setLatestGrade(null);
    setDraftRevision((r) => r + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (screen === 'runner' && activeTest) {
    return (
      <Hsk30MockExamRunner
        key={`${activeTest.id}-${examMode}-${draftRevision}`}
        test={activeTest}
        initialMode={examMode}
        onExit={handleExitRunner}
        onSubmit={handleSubmitExam}
      />
    );
  }

  if (screen === 'results' && activeTest && latestGrade) {
    return (
      <Hsk30MockResultsView
        test={activeTest}
        grade={latestGrade}
        onBackToCatalog={handleBackToCatalog}
        onRetake={handleRetake}
        onOpenChar={onOpenChar}
      />
    );
  }

  return (
    <div className="bg-white text-[#0F172A]">
      {/* Header & Level Switcher */}
      <div className="border-b border-slate-200 px-5 py-6 sm:px-8 sm:py-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#0F766E]">
              Enforced HSK 3.0 Standard · 40 Full-Length Mock Examinations · 2,400 Questions
            </p>
            <h1 className="mt-1.5 font-editorial text-2xl font-bold tracking-[-0.02em] text-[#0F172A] sm:text-3xl">
              HSK 3.0 Mock Exam Center
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Complete timed mock tests and guided study sessions strictly aligned to the enforced
              HSK 3.0 vocabulary, character recognition, handwriting, and grammar syllabus for
              Levels 1–3.
            </p>
          </div>

          {/* 3-Level Selector */}
          <div
            role="tablist"
            aria-label="Select HSK 3.0 Mock Test Level"
            className="grid grid-cols-3 gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-1.5 sm:w-auto"
          >
            {LEVELS.map((lvl) => {
              const s = HSK30_EXAM_SPECS[lvl];
              const active = selectedLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectLevel(lvl)}
                  data-testid={`mock-level-tab-${lvl}`}
                  className={`flex min-w-0 flex-col items-start rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer sm:min-w-[132px] sm:px-4 ${
                    active
                      ? 'bg-[#0F172A] text-white'
                      : 'text-slate-700 hover:bg-white hover:text-[#0F172A]'
                  }`}
                >
                  <span className="font-editorial text-sm font-bold whitespace-nowrap">
                    {s.label}
                  </span>
                  <span
                    className={`mt-0.5 font-mono text-[11px] tabular-nums whitespace-nowrap ${
                      active ? 'text-[#2DD4BF]' : 'text-slate-500'
                    }`}
                  >
                    {s.testCount} Tests
                    <span className="hidden sm:inline"> · {s.totalQuestions} Qs</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Enforced HSK 3.0 Syllabus Specification Band */}
        <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC]">
          <div className="grid grid-cols-2 gap-px bg-slate-200 sm:grid-cols-3 lg:grid-cols-6">
            <div className="bg-[#F8FAFC] p-4">
              <div className="text-[11px] font-medium text-slate-500">Cumulative Words</div>
              <div className="mt-1 font-mono text-lg font-bold text-[#0F172A] tabular-nums">
                {spec.cumulativeWords.toLocaleString()}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-slate-500 tabular-nums">
                +{spec.newWords} at {spec.label}
              </div>
            </div>

            <div className="bg-[#F8FAFC] p-4">
              <div className="text-[11px] font-medium text-slate-500">Recognition Hanzi</div>
              <div className="mt-1 font-mono text-lg font-bold text-[#0F172A] tabular-nums">
                {spec.recognitionChars.toLocaleString()}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-slate-500">{spec.cefr}</div>
            </div>

            <div className="bg-[#F8FAFC] p-4">
              <div className="text-[11px] font-medium text-slate-500">Writing Hanzi</div>
              <div className="mt-1 font-mono text-lg font-bold text-[#0F172A] tabular-nums">
                {spec.writingChars > 0 ? spec.writingChars : 'Not Tested'}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-slate-500">
                {spec.writingChars > 0 ? 'Handwriting required' : 'Pinyin supported'}
              </div>
            </div>

            <div className="bg-[#F8FAFC] p-4">
              <div className="text-[11px] font-medium text-slate-500">Grammar Points</div>
              <div className="mt-1 font-mono text-lg font-bold text-[#0F172A] tabular-nums">
                {spec.grammarPoints}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-slate-500">
                {spec.chineseLabel}
              </div>
            </div>

            <div className="bg-[#F8FAFC] p-4">
              <div className="text-[11px] font-medium text-slate-500">Exam Format</div>
              <div className="mt-1 font-mono text-lg font-bold text-[#0F172A] tabular-nums">
                {spec.totalQuestions} Qs · {spec.durationMinutes}m
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-slate-500 tabular-nums">
                L{spec.listeningCount} · R{spec.readingCount}
                {spec.writingCount > 0 ? ` · W${spec.writingCount}` : ''}
              </div>
            </div>

            <div className="bg-[#F8FAFC] p-4">
              <div className="text-[11px] font-medium text-slate-500">Passing Benchmark</div>
              <div className="mt-1 font-mono text-lg font-bold text-[#0F766E] tabular-nums">
                {spec.passScore} / {spec.maxScore}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-slate-500">
                60% · {spec.requiresSpeakingCompanion ? '+ HSKK Elem.' : 'Standard Band'}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-slate-200 px-4 py-3 text-xs text-slate-600 lg:flex-row lg:items-center">
            <p className="leading-relaxed">{spec.syllabusNote}</p>
            <div className="flex flex-wrap items-center gap-4 shrink-0 font-mono text-[11px] text-slate-500 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Headphones className="h-3.5 w-3.5 text-[#0F766E]" />
                {spec.listeningCount} Listening
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-[#0F766E]" />
                {spec.readingCount} Reading
              </span>
              {spec.writingCount > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <PenLine className="h-3.5 w-3.5 text-[#0F766E]" />
                  {spec.writingCount} Writing
                </span>
              )}
              {spec.requiresSpeakingCompanion && (
                <span className="inline-flex items-center gap-1.5 text-[#0F766E] font-medium">
                  <Mic className="h-3.5 w-3.5" />
                  3 HSKK Speaking
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Level Progress Summary & Filter Controls */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-[#F8FAFC] px-5 py-4 sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          <div className="flex items-baseline gap-2">
            <span className="text-slate-500">Passed</span>
            <span className="font-mono text-sm font-bold text-[#0F172A] tabular-nums">
              {levelStats.passed} / {spec.testCount}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-slate-500">Attempted</span>
            <span className="font-mono text-sm font-bold text-[#0F172A] tabular-nums">
              {levelStats.attempted}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-slate-500">Avg Best</span>
            <span className="font-mono text-sm font-bold text-[#0F766E] tabular-nums">
              {levelStats.avgBest !== null ? `${levelStats.avgBest} / ${spec.maxScore}` : '—'}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter tests by status">
          {(
            [
              { id: 'all', label: `All (${summaries.length})` },
              { id: 'not-started', label: 'Not Started' },
              {
                id: 'in-progress',
                label:
                  levelStats.inProgress > 0
                    ? `In Progress (${levelStats.inProgress})`
                    : 'In Progress',
              },
              { id: 'passed', label: `Passed (${levelStats.passed})` },
            ] as const
          ).map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F766E] text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Exam Catalog Grid */}
      <div className="p-5 sm:p-8">
        {filteredSummaries.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] px-6 py-12 text-center">
            <p className="text-sm font-medium text-slate-700">
              No {spec.label} mock tests match this filter yet.
            </p>
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-50 cursor-pointer"
            >
              Show all {spec.testCount} {spec.label} mock tests
            </button>
          </div>
        ) : (
          <div
            data-testid="mock-test-grid"
            className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredSummaries.map((item) => {
              const res = savedResults[item.id];
              const draftAnswered = draftCounts[item.id] ?? 0;
              const numLabel = String(item.testNumber).padStart(2, '0');

              return (
                <article
                  key={item.id}
                  data-testid={`mock-test-card-${item.id}`}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#0F766E]"
                >
                  <div>
                    {/* Top Row: Test Number + Dual-Coded Status */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                        {spec.label} · TEST {numLabel}
                      </span>

                      {res?.passed ? (
                        <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Passed · {res.bestScore}/{res.maxScore}
                        </span>
                      ) : res ? (
                        <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-amber-700 tabular-nums">
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          Best · {res.bestScore}/{res.maxScore}
                        </span>
                      ) : draftAnswered > 0 ? (
                        <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                          <FileEdit className="h-3.5 w-3.5" aria-hidden="true" />
                          Draft · {draftAnswered}/{spec.totalQuestions}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400 tabular-nums">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {spec.durationMinutes} min
                        </span>
                      )}
                    </div>

                    {/* Titles */}
                    <h2 className="mt-2.5 font-editorial text-base font-bold text-[#0F172A]">
                      {item.title}
                    </h2>
                    <div className="mt-0.5 font-hanzi text-xs text-slate-500">
                      {item.chineseTitle}
                    </div>

                    {/* Theme Focus */}
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                      {item.themeFocus}
                    </p>
                  </div>

                  {/* Metadata & Actions */}
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-slate-500 tabular-nums">
                      <span>
                        {spec.totalQuestions} Qs
                        {spec.requiresSpeakingCompanion ? ' + 3 HSKK' : ''}
                      </span>
                      <span>
                        {res
                          ? `${res.attempts} ${res.attempts === 1 ? 'attempt' : 'attempts'}`
                          : spec.showPinyinInExam
                            ? 'Pinyin included'
                            : 'Hanzi-only exam'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleStartTest(item.testNumber, 'timed')}
                        data-testid={`start-timed-${item.id}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0F766E] px-3 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#115E59] cursor-pointer"
                      >
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        {draftAnswered > 0 ? 'Resume Exam' : 'Timed Exam'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStartTest(item.testNumber, 'study')}
                        data-testid={`start-study-${item.id}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] whitespace-nowrap transition-colors hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer"
                      >
                        Study Mode
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
