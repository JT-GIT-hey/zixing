import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  Hsk30MockTest,
  MockSection,
  MockTestGradeResult,
} from '../data/hsk30MockTypes';
import { speakMandarin } from '../utils/speech';

interface Hsk30MockResultsViewProps {
  test: Hsk30MockTest;
  grade: MockTestGradeResult;
  onBackToCatalog: () => void;
  onRetake: () => void;
  onOpenChar: (char: string) => void;
}

type ReviewFilter = 'all' | 'incorrect' | 'correct';

export function Hsk30MockResultsView({
  test,
  grade,
  onBackToCatalog,
  onRetake,
  onOpenChar,
}: Hsk30MockResultsViewProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [sectionFilter, setSectionFilter] = useState<'all' | MockSection>('all');

  const filteredItems = useMemo(() => {
    return grade.items.filter((item) => {
      if (filter === 'incorrect' && item.isCorrect) return false;
      if (filter === 'correct' && !item.isCorrect) return false;
      if (sectionFilter !== 'all' && item.question.section !== sectionFilter) return false;
      return true;
    });
  }, [grade.items, filter, sectionFilter]);

  const incorrectCount = grade.totalQuestions - grade.correctCount;

  const formatAnswerDisplay = (
    question: MockTestGradeResult['items'][number]['question'],
    answer: string
  ) => {
    if (!answer.trim()) return 'No answer';
    if (question.kind === 'true-false') {
      return answer === 'T' ? '对 (True)' : answer === 'F' ? '错 (False)' : answer;
    }
    if (question.kind === 'single-choice') {
      const opt = question.options?.find((o) => o.key === answer);
      return opt ? `${opt.key}. ${opt.text}` : answer;
    }
    return answer;
  };

  return (
    <div className="p-5 sm:p-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-5">
        <button
          type="button"
          onClick={onBackToCatalog}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0F172A] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" /> Back to HSK {test.level} Tests
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onRetake}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-50 whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Retake Test {test.testNumber}
          </button>
        </div>
      </div>

      {/* Primary Score Summary Card */}
      <div className="mt-6 rounded-2xl bg-[#0F172A] p-6 text-white sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="font-mono text-xs text-[#2DD4BF]">
              {test.spec.chineseLabel} · Mock Test {String(test.testNumber).padStart(2, '0')} Score
              Report
            </div>
            <h2 className="mt-2 font-editorial text-2xl font-bold text-white sm:text-3xl">
              {test.title}
            </h2>
            <p className="mt-1 font-hanzi text-sm text-slate-300">{test.chineseTitle}</p>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <div
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-semibold ${
                  grade.passed
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                    : 'border-amber-500/40 bg-amber-500/15 text-amber-200'
                }`}
              >
                {grade.passed ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0" />
                )}
                <span>{grade.passed ? 'PASSED · 合格' : 'NOT PASSED · 未合格'}</span>
              </div>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                Passing threshold: {grade.passScore} / {grade.maxScore}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-slate-800 pt-6 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div>
              <div className="text-xs text-slate-400">Total Score</div>
              <div className="mt-1 font-mono text-3xl font-bold text-white tabular-nums">
                {grade.totalScore}
                <span className="text-base font-normal text-slate-400">/{grade.maxScore}</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400">Correct</div>
              <div className="mt-1 font-mono text-3xl font-bold text-[#2DD4BF] tabular-nums">
                {grade.correctCount}
                <span className="text-base font-normal text-slate-400">
                  /{grade.totalQuestions}
                </span>
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400">Accuracy</div>
              <div className="mt-1 font-mono text-3xl font-bold text-white tabular-nums">
                {grade.accuracyPct}%
              </div>
            </div>
          </div>
        </div>

        {/* Official Section Score Bars */}
        <div
          className={`mt-7 grid grid-cols-1 gap-4 border-t border-slate-800 pt-6 ${
            grade.sections.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
          }`}
        >
          {grade.sections.map((sec) => (
            <div key={sec.section} className="rounded-xl bg-slate-800/60 p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-slate-200">{sec.label}</span>
                <span className="font-mono text-sm font-semibold text-white tabular-nums">
                  {sec.score} / {sec.maxScore}
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-700">
                <div
                  className={`h-full rounded-full ${
                    sec.score >= 60 ? 'bg-[#14B8A6]' : 'bg-amber-400'
                  }`}
                  style={{ width: `${sec.score}%` }}
                />
              </div>
              <div className="mt-2 font-mono text-[11px] text-slate-400 tabular-nums">
                {sec.correct} of {sec.total} questions correct
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Granular Part-by-Part Accuracy Breakdown */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
        <h3 className="font-editorial text-base font-bold text-[#0F172A]">
          Section &amp; Part Diagnostic Breakdown
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {grade.parts.map((part) => {
            const pct = part.total > 0 ? Math.round((part.correct / part.total) * 100) : 0;
            return (
              <div
                key={`${part.section}-${part.partNumber}`}
                className="rounded-lg border border-slate-200 bg-white p-3.5"
              >
                <div className="truncate text-xs font-medium text-slate-700" title={part.partTitle}>
                  {part.partTitle}
                </div>
                <div className="mt-2 flex items-baseline justify-between font-mono text-xs tabular-nums">
                  <span className="font-semibold text-[#0F172A]">
                    {part.correct}/{part.total}
                  </span>
                  <span className={pct >= 60 ? 'text-[#0F766E]' : 'text-amber-700'}>{pct}%</span>
                </div>
                <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${pct >= 60 ? 'bg-[#0F766E]' : 'bg-amber-500'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Answer Key & Explanations */}
      <div className="mt-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-editorial text-xl font-bold text-[#0F172A]">
              Answer Key &amp; Full Explanations
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Review listening transcripts, Pinyin, English meanings, and syllabus grammar notes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: `All (${grade.totalQuestions})` },
                { id: 'incorrect', label: `Incorrect (${incorrectCount})` },
                { id: 'correct', label: `Correct (${grade.correctCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  filter === tab.id
                    ? 'bg-[#0F172A] text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}

            <select
              aria-label="Filter review by section"
              value={sectionFilter}
              onChange={(e) => setSectionFilter(e.target.value as 'all' | MockSection)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700"
            >
              <option value="all">All Sections</option>
              <option value="listening">Listening</option>
              <option value="reading">Reading</option>
              {test.spec.writingCount > 0 && <option value="writing">Writing</option>}
            </select>
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-8 text-center text-sm text-slate-600">
            No questions match this filter.
          </div>
        ) : (
          <div className="mt-5 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {filteredItems.map(({ question, userAnswer, isCorrect }) => (
              <div key={question.id} className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                      Q{String(question.number).padStart(2, '0')}
                    </span>
                    <span className="text-xs text-slate-400">·</span>
                    <span className="text-xs font-medium text-slate-600">{question.partTitle}</span>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 font-mono text-xs font-semibold ${
                      isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5" />
                    )}
                    {isCorrect ? 'Correct' : 'Incorrect'}
                  </span>
                </div>

                {/* Listening Transcript */}
                {question.audioScript && (
                  <div className="mt-3 rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium text-[#0F766E]">
                        Listening Transcript
                      </span>
                      <button
                        type="button"
                        onClick={() => void speakMandarin(question.audioScript || '')}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:text-[#115E59] cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" /> Replay Audio
                      </button>
                    </div>
                    <p className="mt-1.5 whitespace-pre-line font-hanzi text-sm leading-relaxed text-[#0F172A]">
                      {question.audioScript}
                    </p>
                    {question.audioPinyin && (
                      <p className="mt-1 whitespace-pre-line font-mono text-xs text-slate-500">
                        {question.audioPinyin}
                      </p>
                    )}
                  </div>
                )}

                {/* Question Prompt */}
                <div className="mt-3">
                  <p className="whitespace-pre-line font-hanzi text-[15px] font-medium text-[#0F172A]">
                    {question.prompt}
                    {question.targetPinyinCue && (
                      <span className="ml-2 font-mono text-sm font-semibold text-[#0F766E]">
                        ({question.targetPinyinCue})
                      </span>
                    )}
                  </p>
                  {question.promptPinyin && (
                    <p className="mt-0.5 font-mono text-xs text-slate-500">
                      {question.promptPinyin}
                    </p>
                  )}
                  {question.subQuestion && (
                    <p className="mt-1.5 font-hanzi text-sm text-slate-700">
                      {question.subQuestion}
                    </p>
                  )}
                </div>

                {/* User vs Official Answer */}
                <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div
                    className={`rounded-lg border px-3.5 py-2.5 text-xs ${
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950'
                        : 'border-rose-200 bg-rose-50/60 text-rose-950'
                    }`}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wide opacity-75">
                      Your Answer
                    </div>
                    <div className="mt-0.5 font-hanzi text-sm font-semibold">
                      {formatAnswerDisplay(question, userAnswer)}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-xs text-[#0F172A]">
                    <div className="font-mono text-[10px] uppercase tracking-wide text-slate-500">
                      Official Answer
                    </div>
                    <div className="mt-0.5 font-hanzi text-sm font-semibold text-[#0F766E]">
                      {formatAnswerDisplay(question, question.correctAnswer)}
                    </div>
                  </div>
                </div>

                {/* Meaning, Explanation & Clickable Target Vocabulary */}
                <div className="mt-3.5 space-y-1 text-xs leading-relaxed text-slate-600">
                  <p>
                    <span className="font-semibold text-slate-800">Meaning: </span>
                    {question.englishMeaning}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-800">Explanation: </span>
                    {question.explanation}
                  </p>
                  {question.targetWords.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className="font-semibold text-slate-800">HSK 3.0 Target:</span>
                      {question.targetWords.map((w) => {
                        const firstChar = Array.from(w).find((c) => /[\u4e00-\u9fff]/.test(c));
                        return (
                          <button
                            key={w}
                            type="button"
                            onClick={() => firstChar && onOpenChar(firstChar)}
                            className="font-hanzi text-xs font-semibold text-[#0F766E] underline decoration-[#0F766E]/40 underline-offset-2 hover:text-[#115E59] cursor-pointer"
                            title={`Inspect ${w} in Character Dictionary`}
                          >
                            {w}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
