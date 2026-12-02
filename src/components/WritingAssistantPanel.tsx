import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  PenLine,
  RotateCcw,
  Sparkles,
  Volume2,
  Wand2,
} from 'lucide-react';
import {
  getLoadedHanziDict,
  loadFullHanziDict,
  subscribeDictReady,
  type FullHanziDict,
} from '../utils/datasetLoader';
import { speakMandarin } from '../utils/speech';
import {
  analyzeChineseEssay,
  SAMPLE_ESSAYS,
  type WritingIssue,
  type WritingRegisterMode,
} from '../utils/writingAssistantEngine';

interface WritingAssistantPanelProps {
  onPracticePassage: (text: string) => void;
}

export function WritingAssistantPanel({ onPracticePassage }: WritingAssistantPanelProps) {
  const [essayText, setEssayText] = useState<string>(SAMPLE_ESSAYS[1].text);
  const [registerMode, setRegisterMode] = useState<WritingRegisterMode>(
    SAMPLE_ESSAYS[1].registerMode
  );
  const [activeSampleId, setActiveSampleId] = useState<string>(SAMPLE_ESSAYS[1].id);
  const [sampleLevelFilter, setSampleLevelFilter] = useState<string>('All');
  const [appliedCount, setAppliedCount] = useState<number>(0);
  const [fullDict, setFullDict] = useState<FullHanziDict | null>(() => getLoadedHanziDict());

  useEffect(() => {
    void loadFullHanziDict().then((d) => {
      if (d) setFullDict(d);
    });
    return subscribeDictReady(() => {
      setFullDict(getLoadedHanziDict());
    });
  }, []);

  const sampleLevels = useMemo(() => {
    const levels = Array.from(new Set(SAMPLE_ESSAYS.map((s) => s.level))).sort((a, b) =>
      a.localeCompare(b, undefined, { numeric: true })
    );
    return ['All', ...levels];
  }, []);

  const visibleSamples = useMemo(() => {
    const list =
      sampleLevelFilter === 'All'
        ? [...SAMPLE_ESSAYS]
        : SAMPLE_ESSAYS.filter((s) => s.level === sampleLevelFilter);
    return list.sort((a, b) => a.level.localeCompare(b.level, undefined, { numeric: true }));
  }, [sampleLevelFilter]);

  const activeSample = useMemo(
    () => SAMPLE_ESSAYS.find((s) => s.id === activeSampleId) || null,
    [activeSampleId]
  );

  const analysis = useMemo(
    () => analyzeChineseEssay(essayText, registerMode, fullDict),
    [essayText, registerMode, fullDict]
  );

  const handleLoadSample = (sampleId: string) => {
    const sample = SAMPLE_ESSAYS.find((s) => s.id === sampleId);
    if (!sample) return;
    setActiveSampleId(sample.id);
    setEssayText(sample.text);
    setRegisterMode(sample.registerMode);
    setAppliedCount(0);
  };

  const handleApplySingleIssue = (issue: WritingIssue) => {
    const currentTrimmed = essayText.trim();
    const sliceMatch = currentTrimmed.slice(issue.startIndex, issue.endIndex);
    if (sliceMatch === issue.matchedText) {
      const next =
        currentTrimmed.slice(0, issue.startIndex) +
        issue.replacement +
        currentTrimmed.slice(issue.endIndex);
      setEssayText(next);
      setAppliedCount((c) => c + 1);
      return;
    }
    if (essayText.includes(issue.matchedText)) {
      setEssayText(essayText.replace(issue.matchedText, issue.replacement));
      setAppliedCount((c) => c + 1);
    }
  };

  const handleApplyAll = () => {
    if (analysis.improvedText && analysis.improvedText !== essayText.trim()) {
      const totalChanges =
        analysis.grammarIssues.length +
        (registerMode === 'formal' ? analysis.registerIssues.length : 0);
      setEssayText(analysis.improvedText);
      setAppliedCount((c) => c + Math.max(1, totalChanges));
    }
  };

  const actionableCount =
    analysis.grammarIssues.length +
    (registerMode === 'formal' ? analysis.registerIssues.length : 0);

  return (
    <div className="bg-white">
      {/* Header & Sample Selector */}
      <div className="border-b border-[#E2E8F0] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
              Chinese Writing Assistant <span className="font-hanzi text-[#0F766E]">写作助手</span>
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              Paste or compose a Mandarin paragraph to catch learner grammar errors, collocation
              slips, punctuation mismatches, and formal register upgrades instantly.
            </p>
          </div>

          <div
            role="group"
            aria-label="Target writing register"
            className="inline-flex shrink-0 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1"
          >
            <button
              type="button"
              onClick={() => setRegisterMode('standard')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                registerMode === 'standard'
                  ? 'bg-[#0F172A] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Standard Everyday
            </button>
            <button
              type="button"
              onClick={() => setRegisterMode('formal')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                registerMode === 'formal'
                  ? 'bg-[#0F766E] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Formal / Academic
            </button>
          </div>
        </div>

        {/* Sample Essays Bar with HSK Level Filter & Compact Dropdown */}
        <div className="mt-4 flex flex-col justify-between gap-2.5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[11px] font-medium text-[#64748B]">
              Sample Drafts ({SAMPLE_ESSAYS.length}):
            </span>
            {sampleLevels.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  setSampleLevelFilter(lvl);
                  const nextPool =
                    lvl === 'All'
                      ? SAMPLE_ESSAYS
                      : SAMPLE_ESSAYS.filter((s) => s.level === lvl);
                  if (nextPool.length > 0 && !nextPool.some((s) => s.id === activeSampleId)) {
                    handleLoadSample(nextPool[0].id);
                  }
                }}
                className={`rounded border px-2 py-0.5 font-mono text-[11px] font-medium cursor-pointer ${
                  sampleLevelFilter === lvl
                    ? 'border-[#0F172A] bg-[#0F172A] text-white'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#0F172A]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="writing-sample-select" className="sr-only">
              Select sample Mandarin essay
            </label>
            <select
              id="writing-sample-select"
              value={activeSampleId}
              onChange={(e) => handleLoadSample(e.target.value)}
              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#0F172A] focus:border-[#0F766E] focus:bg-white focus:outline-none"
            >
              {!activeSample && <option value="">Custom Draft</option>}
              {visibleSamples.map((sample) => (
                <option key={sample.id} value={sample.id}>
                  [{sample.level} · {sample.genre}] {sample.title}
                </option>
              ))}
            </select>

            <button
              type="button"
              aria-label="Previous sample draft"
              onClick={() => {
                const idx = visibleSamples.findIndex((s) => s.id === activeSampleId);
                const prev =
                  visibleSamples[(idx <= 0 ? visibleSamples.length : idx) - 1] || visibleSamples[0];
                if (prev) handleLoadSample(prev.id);
              }}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0F766E] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              aria-label="Next sample draft"
              onClick={() => {
                const idx = visibleSamples.findIndex((s) => s.id === activeSampleId);
                const next = visibleSamples[(idx + 1) % visibleSamples.length] || visibleSamples[0];
                if (next) handleLoadSample(next.id);
              }}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0F766E] cursor-pointer"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {activeSample && (
          <p className="mt-2 text-[11px] text-[#64748B]">
            <span className="font-semibold text-[#0F766E]">{activeSample.genre}:</span>{' '}
            {activeSample.description}
          </p>
        )}
      </div>

      {/* Main 2-column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Essay Editor & Metrics */}
        <div className="border-b border-[#E2E8F0] p-5 sm:p-6 lg:col-span-6 lg:border-r lg:border-b-0">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="writing-assistant-editor"
              className="text-xs font-semibold text-[#0F172A]"
            >
              Your Mandarin Draft
            </label>
            <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
              {analysis.stats.chineseCharCount} chars · {analysis.stats.sentenceCount} sentences
            </span>
          </div>

          <textarea
            id="writing-assistant-editor"
            value={essayText}
            onChange={(e) => {
              setEssayText(e.target.value);
              setActiveSampleId('');
            }}
            rows={8}
            placeholder="在此输入中文短文或句子，系统将实时检查语法、搭配、标点与书面语表达……"
            className="mt-2.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 font-hanzi text-base leading-relaxed text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F766E] focus:bg-white focus:outline-none"
          />

          {/* Editor Action Bar */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void speakMandarin(essayText)}
                disabled={analysis.stats.chineseCharCount === 0}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs font-medium text-[#0F172A] hover:border-[#0F172A] disabled:opacity-40 cursor-pointer"
              >
                <Volume2 className="h-3.5 w-3.5 text-[#0F766E]" /> Read Aloud
              </button>
              <button
                type="button"
                onClick={() => onPracticePassage(essayText)}
                disabled={analysis.stats.chineseCharCount === 0}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs font-medium text-[#475569] hover:border-[#0F172A] hover:text-[#0F172A] disabled:opacity-40 cursor-pointer"
              >
                <PenLine className="h-3.5 w-3.5" /> Practice Writing
              </button>
              <button
                type="button"
                onClick={() => {
                  setEssayText('');
                  setActiveSampleId('');
                  setAppliedCount(0);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs font-medium text-[#64748B] hover:border-[#0F172A] hover:text-[#0F172A] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Clear
              </button>
            </div>

            {actionableCount > 0 && (
              <button
                type="button"
                onClick={handleApplyAll}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F766E] px-3.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
              >
                <Wand2 className="h-3.5 w-3.5" /> Apply All Fixes ({actionableCount})
              </button>
            )}
          </div>

          {/* Diagnostic Summary Grid */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
              <div className="font-mono text-[11px] text-[#64748B]">Clarity Score</div>
              <div className="mt-1 font-editorial text-2xl font-bold text-[#0F172A] tabular-nums">
                {analysis.score}
                <span className="text-xs font-normal text-[#64748B]">/100</span>
              </div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
              <div className="font-mono text-[11px] text-[#64748B]">Est. HSK Band</div>
              <div className="mt-1 font-editorial text-base font-bold text-[#0F766E]">
                {analysis.stats.hskSummary.recommendedBand}
              </div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
              <div className="font-mono text-[11px] text-[#64748B]">Lexical Variety</div>
              <div className="mt-1 font-editorial text-2xl font-bold text-[#0F172A] tabular-nums">
                {analysis.stats.lexicalDiversityPct}%
              </div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
              <div className="font-mono text-[11px] text-[#64748B]">Avg Sentence</div>
              <div className="mt-1 font-editorial text-2xl font-bold text-[#0F172A] tabular-nums">
                {analysis.stats.avgSentenceLength}
                <span className="text-xs font-normal text-[#64748B]"> chars</span>
              </div>
            </div>
          </div>

          {/* Polished Preview */}
          {actionableCount > 0 && analysis.improvedText !== essayText.trim() && (
            <div className="mt-5 rounded-xl border border-[#CCFBF1] bg-[#F0FDFA] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#0F766E]">
                  Suggested Polished Version
                </span>
                <button
                  type="button"
                  onClick={() => void speakMandarin(analysis.improvedText)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#0F766E] hover:underline cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Listen
                </button>
              </div>
              <p className="mt-2 font-hanzi text-base leading-relaxed text-[#0F172A]">
                {analysis.improvedText}
              </p>
            </div>
          )}

          {appliedCount > 0 && actionableCount === 0 && (
            <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#CCFBF1] bg-[#F0FDFA] px-4 py-3 text-xs font-medium text-[#0F766E]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              All suggested improvements have been applied ({appliedCount} refinements made).
            </div>
          )}
        </div>

        {/* Right: Structured Diagnostic Feedback */}
        <div className="p-5 sm:p-6 lg:col-span-6">
          {/* 1. Grammar, Collocation & Punctuation */}
          <div>
            <div className="flex items-baseline justify-between">
              <h3 className="text-xs font-semibold text-[#0F172A]">
                Grammar, Collocation &amp; Punctuation
              </h3>
              <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                {analysis.grammarIssues.length} detected
              </span>
            </div>

            {analysis.grammarIssues.length === 0 ? (
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs text-[#334155]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F766E]" />
                No grammar or punctuation errors detected in your current draft.
              </div>
            ) : (
              <div className="mt-3 space-y-2.5">
                {analysis.grammarIssues.map((issue) => (
                  <div
                    key={issue.id}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`font-mono text-[10px] font-semibold uppercase tracking-wide ${
                              issue.severity === 'error' ? 'text-rose-700' : 'text-amber-700'
                            }`}
                          >
                            {issue.category}
                          </span>
                          <span className="text-xs font-semibold text-[#0F172A]">
                            {issue.title}
                          </span>
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-2 font-hanzi text-sm">
                          <span className="rounded bg-rose-50 px-2 py-0.5 text-rose-700 line-through">
                            {issue.matchedText}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#64748B]" />
                          <span className="rounded bg-[#F0FDFA] px-2 py-0.5 font-semibold text-[#0F766E]">
                            {issue.replacement}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                          {issue.explanation}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleApplySingleIssue(issue)}
                        className="shrink-0 rounded-md border border-[#0F766E] bg-white px-2.5 py-1 text-xs font-semibold text-[#0F766E] hover:bg-[#0F766E] hover:text-white cursor-pointer"
                      >
                        Apply Fix
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 2. Formal / Academic Register Upgrades */}
          <div className="mt-6 border-t border-[#E2E8F0] pt-5">
            <div className="flex items-baseline justify-between">
              <h3 className="text-xs font-semibold text-[#0F172A]">
                Written &amp; Formal Register Upgrades
              </h3>
              <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                {analysis.registerIssues.length} suggestions
              </span>
            </div>

            {analysis.registerIssues.length === 0 ? (
              <p className="mt-2 text-xs text-[#64748B]">
                No overly casual expressions flagged. Your register is crisp and consistent.
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                {analysis.registerIssues.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 font-hanzi text-sm">
                        <span className="text-[#475569]">{item.matchedText}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#64748B]" />
                        <span className="font-semibold text-[#0F766E]">{item.replacement}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                        {item.explanation}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleApplySingleIssue(item)}
                      className="shrink-0 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#0F172A] hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer"
                    >
                      Upgrade
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 3. Cohesion & Discourse Tips */}
          {analysis.cohesionTips.length > 0 && (
            <div className="mt-6 border-t border-[#E2E8F0] pt-5">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
                <Sparkles className="h-3.5 w-3.5 text-[#0F766E]" /> Flow &amp; Cohesion Notes
              </h3>
              <div className="mt-3 space-y-2">
                {analysis.cohesionTips.map((tip) => (
                  <div
                    key={tip.id}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs"
                  >
                    <div className="font-semibold text-[#0F172A]">{tip.title}</div>
                    <p className="mt-0.5 text-[#475569]">{tip.detail}</p>
                    <p className="mt-1 text-[#0F766E]">{tip.suggestion}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
