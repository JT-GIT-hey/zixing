import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Bookmark,
  BookmarkCheck,
  FileText,
  Loader2,
  PenLine,
  Play,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import {
  COMPARE_PRESETS,
  COMPONENT_FAMILIES,
  HANZI_CATALOG,
} from '../data/hanziCatalog';
import {
  getExampleSentencesForChar,
  type SentenceUsageType,
} from '../data/dictionarySentences';
import {
  PINYIN_FINALS,
  PINYIN_INITIALS,
  VALID_PINYIN_CELLS,
} from '../data/poetryAndPinyin';
import {
  getLoadedHanziDict,
  getLoadedHskVocab,
  getLoadedRadicals,
  loadFullHanziDict,
  loadFullHskVocab,
  loadFullRadicals,
  subscribeDictReady,
  subscribeVocabReady,
  type FullHanziDict,
  type FullRadicalGroup,
  type HskVocabEntry,
} from '../utils/datasetLoader';
import {
  applyToneMark,
  convertChineseScript,
  extractChineseChars,
  findCharsByTonePinyin,
  getCompoundExamplesForChar,
  getScriptPairs,
  resolveHanziEntry,
  resolveVocabularyWord,
  searchCatalog,
  searchVocabularyWords,
  type VocabSearchMatch,
} from '../utils/hanziLogic';
import {
  getSpeechState,
  setPreferredVoice,
  speakMandarin,
  subscribeSpeechState,
  type MandarinVoice,
  type SpeechState,
} from '../utils/speech';
import {
  HanziCanvas,
  StrokeSequenceStrip,
  type GridStyle,
  type HanziCanvasHandle,
} from './HanziCanvas';

export type DictionarySubTab = 'lookup' | 'radicals' | 'compare' | 'pinyin-chart' | 'traditional';

interface DictionaryViewProps {
  selectedChar: string;
  onSelectChar: (char: string) => void;
  selectedWord?: string | null;
  onSelectWord?: (word: string | null) => void;
  subTab: DictionarySubTab;
  onSubTabChange: (tab: DictionarySubTab) => void;
  savedChars: string[];
  onToggleSave: (char: string) => void;
  onPracticeChars: (chars: string) => void;
  onPracticePassage?: (text: string) => void;
  onWorksheetChars: (chars: string) => void;
}

export function DictionaryView({
  selectedChar,
  onSelectChar,
  selectedWord = null,
  onSelectWord,
  subTab,
  onSubTabChange,
  savedChars,
  onToggleSave,
  onPracticeChars,
  onPracticePassage,
  onWorksheetChars,
}: DictionaryViewProps) {
  const [searchInput, setSearchInput] = useState('');
  const [gridStyle, setGridStyle] = useState<GridStyle>('mizige');
  const [showOutline, setShowOutline] = useState(true);
  const [highlightRadical, setHighlightRadical] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [liveStrokeCount, setLiveStrokeCount] = useState<number | null>(null);
  const [compareInput, setCompareInput] = useState('清请情晴');
  const [speechState, setSpeechState] = useState<SpeechState>(getSpeechState);

  // Full datasets (9,574 chars, 11,189 HSK words & 293 Kangxi radicals)
  const [fullDict, setFullDict] = useState<FullHanziDict | null>(getLoadedHanziDict);
  const [fullVocab, setFullVocab] = useState<HskVocabEntry[] | null>(getLoadedHskVocab);
  const [radicalsList, setRadicalsList] = useState<FullRadicalGroup[] | null>(getLoadedRadicals);
  const [radicalQuery, setRadicalQuery] = useState('');
  const [selectedRadicalSymbol, setSelectedRadicalSymbol] = useState<string>('氵');
  const [radicalShowAll, setRadicalShowAll] = useState(false);

  // Interactive 4-Tone Pinyin Chart state
  const [selectedSyllable, setSelectedSyllable] = useState<string>('ma');
  const [selectedTone, setSelectedTone] = useState<1 | 2 | 3 | 4>(1);

  // Simplified <-> Traditional Studio state (/traditional)
  const [scriptText, setScriptText] = useState<string>('我学习汉语，热爱中国文化与书法艺术。');
  const [scriptDirection, setScriptDirection] = useState<'traditional' | 'simplified'>('traditional');
  const [pairSearch, setPairSearch] = useState<string>('');
  const [selectedPairSimp, setSelectedPairSimp] = useState<string>('汉');

  const canvasRef = useRef<HanziCanvasHandle>(null);

  useEffect(() => subscribeSpeechState(setSpeechState), []);

  useEffect(() => {
    const unsubDict = subscribeDictReady(() => setFullDict(getLoadedHanziDict()));
    const unsubVocab = subscribeVocabReady(() => setFullVocab(getLoadedHskVocab()));
    if (!getLoadedHanziDict()) {
      void loadFullHanziDict().then(setFullDict).catch(() => {});
    }
    if (!getLoadedHskVocab()) {
      void loadFullHskVocab().then(setFullVocab).catch(() => {});
    }
    return () => {
      unsubDict();
      unsubVocab();
    };
  }, []);

  useEffect(() => {
    if (subTab === 'radicals' && !radicalsList) {
      void loadFullRadicals().then(setRadicalsList).catch(() => {});
    }
  }, [subTab, radicalsList]);

  const entry = useMemo(
    () => resolveHanziEntry(selectedChar, HANZI_CATALOG, fullDict) || HANZI_CATALOG[0],
    [selectedChar, fullDict]
  );

  const [sentenceFilter, setSentenceFilter] = useState<'All' | SentenceUsageType>('All');

  useEffect(() => {
    setSentenceFilter('All');
  }, [entry.char]);

  const compoundExamples = useMemo(
    () => getCompoundExamplesForChar(entry.char, fullVocab, entry.examples, 6),
    [entry.char, entry.examples, fullVocab]
  );

  const exampleSentences = useMemo(
    () => getExampleSentencesForChar(entry, compoundExamples, fullDict),
    [entry, compoundExamples, fullDict]
  );

  const sentenceTypes = useMemo(
    () => Array.from(new Set(exampleSentences.map((s) => s.type))),
    [exampleSentences]
  );

  const visibleSentences = useMemo(
    () =>
      sentenceFilter === 'All'
        ? exampleSentences
        : exampleSentences.filter((s) => s.type === sentenceFilter),
    [exampleSentences, sentenceFilter]
  );

  const wordMatches = useMemo(
    () => searchVocabularyWords(searchInput, fullVocab, 40),
    [searchInput, fullVocab]
  );

  const filteredList = useMemo(
    () => searchCatalog(searchInput, HANZI_CATALOG, fullDict, 80),
    [searchInput, fullDict]
  );

  const activeWord = useMemo(
    () => (selectedWord ? resolveVocabularyWord(selectedWord, fullVocab, fullDict) : null),
    [selectedWord, fullVocab, fullDict]
  );

  const activeWordCharEntries = useMemo(() => {
    if (!activeWord) return [];
    return activeWord.chars.map((ch) => ({
      char: ch,
      info: resolveHanziEntry(ch, HANZI_CATALOG, fullDict),
    }));
  }, [activeWord, fullDict]);

  const handleChooseWord = (word: VocabSearchMatch) => {
    onSelectWord?.(word.simplified);
    if (word.chars.length > 0) {
      onSelectChar(word.chars[0]);
      setLiveStrokeCount(null);
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    if (wordMatches.length > 0) {
      handleChooseWord(wordMatches[0]);
      return;
    }
    const typedChars = extractChineseChars(searchInput);
    if (typedChars.length >= 2) {
      const resolved = resolveVocabularyWord(searchInput, fullVocab, fullDict);
      if (resolved) {
        handleChooseWord(resolved);
        return;
      }
    }
    if (filteredList.length > 0) {
      onSelectWord?.(null);
      onSelectChar(filteredList[0].char);
      setLiveStrokeCount(null);
    }
  };

  const compareChars = useMemo(() => {
    const extracted = extractChineseChars(compareInput, true).slice(0, 4);
    return extracted.length > 0 ? extracted : ['清', '请', '情', '晴'];
  }, [compareInput]);

  const filteredRadicals = useMemo(() => {
    const source = radicalsList || [];
    const q = radicalQuery.trim().toLowerCase();
    if (!q) return source;
    return source.filter(
      (item) =>
        item.r.includes(q) ||
        item.p.toLowerCase().includes(q) ||
        item.m.toLowerCase().includes(q)
    );
  }, [radicalsList, radicalQuery]);

  const activeRadicalGroup = useMemo(() => {
    if (!radicalsList || radicalsList.length === 0) return null;
    return (
      radicalsList.find((r) => r.r === selectedRadicalSymbol) ||
      filteredRadicals[0] ||
      radicalsList[0]
    );
  }, [radicalsList, filteredRadicals, selectedRadicalSymbol]);

  const activeToneSyllable = useMemo(
    () => applyToneMark(selectedSyllable, selectedTone),
    [selectedSyllable, selectedTone]
  );

  const toneMatches = useMemo(() => {
    const byTone: Record<1 | 2 | 3 | 4, ReturnType<typeof findCharsByTonePinyin>> = {
      1: findCharsByTonePinyin(applyToneMark(selectedSyllable, 1), fullDict),
      2: findCharsByTonePinyin(applyToneMark(selectedSyllable, 2), fullDict),
      3: findCharsByTonePinyin(applyToneMark(selectedSyllable, 3), fullDict),
      4: findCharsByTonePinyin(applyToneMark(selectedSyllable, 4), fullDict),
    };
    return byTone;
  }, [selectedSyllable, fullDict]);

  const allScriptPairs = useMemo(() => getScriptPairs(fullDict), [fullDict]);

  const filteredScriptPairs = useMemo(() => {
    const q = pairSearch.trim().toLowerCase();
    if (!q) return allScriptPairs.slice(0, 60);
    return allScriptPairs
      .filter(
        (p) =>
          p.simplified.includes(q) ||
          p.traditional.includes(q) ||
          p.pinyin.toLowerCase().includes(q) ||
          p.meaning.toLowerCase().includes(q)
      )
      .slice(0, 60);
  }, [allScriptPairs, pairSearch]);

  const activeScriptPair = useMemo(
    () =>
      allScriptPairs.find((p) => p.simplified === selectedPairSimp) ||
      allScriptPairs[0] || {
        simplified: '汉',
        traditional: '漢',
        pinyin: 'hàn',
        meaning: 'Han Chinese',
        hsk3: 1,
      },
    [allScriptPairs, selectedPairSimp]
  );

  const convertedScriptText = useMemo(
    () => convertChineseScript(scriptText, scriptDirection, fullDict),
    [scriptText, scriptDirection, fullDict]
  );

  const isSaved = savedChars.includes(entry.char);

  const handlePlayTone = (tone: 1 | 2 | 3 | 4) => {
    setSelectedTone(tone);
    const matchingChars = toneMatches[tone];
    if (matchingChars.length > 0) {
      void speakMandarin(matchingChars[0].char, 0.85);
    } else {
      void speakMandarin(applyToneMark(selectedSyllable, tone), 0.85);
    }
  };

  return (
    <div className="w-full bg-white text-[#0F172A]">
      {/* Modern Platform Workspace Header */}
      <div className="border-b border-slate-200 bg-white px-6 py-7 sm:px-8">
        <p className="text-xs font-medium text-[#0F766E]">
          Mandarin Dictionary ·{' '}
          {fullVocab ? `${fullVocab.length.toLocaleString()} Words` : '11,189 Words'} ·{' '}
          {fullDict ? `${Object.keys(fullDict).length.toLocaleString()} Characters` : '9,574 Characters'} · Simplified &amp; Traditional
        </p>
        <h1 className="mt-1.5 font-editorial text-2xl font-bold text-[#0F172A] sm:text-3xl">
          Word &amp; Character Dictionary, Radicals &amp; Pinyin Lab
        </h1>
      </div>

      {/* Sleek Segmented Workspace Sub-Tab Bar */}
      <div
        role="tablist"
        aria-label="Dictionary sections"
        className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-200 bg-slate-50 px-6 py-2.5 sm:px-8"
      >
        {(
          [
            { id: 'lookup', label: 'Word & Character Lookup' },
            { id: 'radicals', label: 'Radicals (293)' },
            { id: 'compare', label: 'Character Compare' },
            { id: 'pinyin-chart', label: 'Pinyin Chart' },
            { id: 'traditional', label: '简 ↔ 繁 Traditional' },
          ] as { id: DictionarySubTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={subTab === tab.id}
            onClick={() => onSubTabChange(tab.id)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              subTab === tab.id
                ? 'bg-[#0F766E] text-white shadow-xs'
                : 'text-slate-600 hover:bg-white hover:text-[#0F172A]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ============================================================
          SUB-TAB 1: CHARACTER INSPECTOR (FULL 9,574-CHAR DICTIONARY)
         ============================================================ */}
      {subTab === 'lookup' && (
        <section className="bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Search & Character Rail (4 cols) */}
            <div className="border-b border-[#E2E8F0] lg:col-span-4 lg:border-r lg:border-b-0">
              <div className="border-b border-[#E2E8F0] p-4">
                <label htmlFor="dict-search" className="sr-only">
                  Search any Mandarin word (e.g. xihuan, 喜欢), Chinese character, pinyin, or English
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                  <input
                    id="dict-search"
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    onKeyDown={handleSearchKeyDown}
                    placeholder="Search words or Hanzi (xihuan, 喜欢, water)..."
                    className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2.5 pr-8 pl-9 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0F766E] focus:bg-white focus:outline-none"
                  />
                  {searchInput && (
                    <button
                      type="button"
                      onClick={() => setSearchInput('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-[#0F172A] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-[#64748B] tabular-nums">
                  <span>
                    {searchInput.trim()
                      ? `${wordMatches.length} word${wordMatches.length === 1 ? '' : 's'} · ${filteredList.length} char${filteredList.length === 1 ? '' : 's'}`
                      : 'Showing top specimens'}
                  </span>
                  <span>Words &amp; Hanzi (简/繁)</span>
                </div>
              </div>

              <div className="max-h-[680px] divide-y divide-[#E2E8F0] overflow-y-auto">
                {searchInput.trim() && wordMatches.length === 0 && filteredList.length === 0 ? (
                  <div className="p-6 text-sm text-[#475569]">
                    No match found. Try a full word in Pinyin (xihuan, nihao, lvyou), Chinese (喜欢,
                    龙), or English (like, dragon, water).
                  </div>
                ) : (
                  <>
                    {/* Multi-character Word Matches (shown first whenever present) */}
                    {wordMatches.length > 0 && (
                      <div data-testid="dict-word-results">
                        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 font-mono text-[11px] font-semibold text-[#0F766E]">
                          <span>Words &amp; Compounds</span>
                          <span className="tabular-nums">{wordMatches.length}</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0]">
                          {wordMatches.map((w) => {
                            const isWordActive = activeWord?.simplified === w.simplified;
                            return (
                              <button
                                key={w.simplified}
                                type="button"
                                data-testid={`dict-word-item-${w.simplified}`}
                                onClick={() => handleChooseWord(w)}
                                className={`flex w-full items-center justify-between px-4 py-3 text-left transition-colors cursor-pointer ${
                                  isWordActive ? 'bg-[#0F172A] text-white' : 'hover:bg-[#F8FAFC]'
                                }`}
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <span className="font-hanzi text-xl font-medium shrink-0">
                                    {w.simplified}
                                  </span>
                                  <div className="min-w-0">
                                    <div
                                      className={`font-mono text-xs ${
                                        isWordActive ? 'text-[#2DD4BF]' : 'text-[#0F766E]'
                                      }`}
                                    >
                                      {w.pinyin}
                                      {w.traditional && w.traditional !== w.simplified
                                        ? ` · ${w.traditional}`
                                        : ''}
                                    </div>
                                    <div
                                      className={`truncate text-xs ${
                                        isWordActive ? 'text-slate-200' : 'text-[#475569]'
                                      }`}
                                    >
                                      {w.meaning}
                                    </div>
                                  </div>
                                </div>
                                <span
                                  className={`ml-2 shrink-0 font-mono text-[11px] tabular-nums ${
                                    isWordActive ? 'text-slate-300' : 'text-[#64748B]'
                                  }`}
                                >
                                  {w.hsk3
                                    ? `HSK ${w.hsk3 === 7 ? '7–9' : w.hsk3}`
                                    : w.hsk2
                                      ? `HSK ${w.hsk2}`
                                      : 'Word'}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Single Character Matches */}
                    {filteredList.length > 0 && (
                      <div data-testid="dict-char-results">
                        {searchInput.trim() && (
                          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 font-mono text-[11px] font-semibold text-slate-600">
                            <span>Single Characters</span>
                            <span className="tabular-nums">{filteredList.length}</span>
                          </div>
                        )}
                        <div className="divide-y divide-[#E2E8F0]">
                          {filteredList.map((item) => {
                            const active = !activeWord && item.char === entry.char;
                            return (
                              <button
                                key={item.char}
                                type="button"
                                onClick={() => {
                                  onSelectWord?.(null);
                                  onSelectChar(item.char);
                                  setLiveStrokeCount(null);
                                }}
                                className={`flex w-full items-center justify-between px-4 py-3 text-left transition-colors cursor-pointer ${
                                  active ? 'bg-[#0F172A] text-white' : 'hover:bg-[#F8FAFC]'
                                }`}
                              >
                                <div className="flex items-center gap-3.5 min-w-0">
                                  <span className="font-hanzi text-2xl shrink-0">{item.char}</span>
                                  <div className="min-w-0">
                                    <div
                                      className={`font-mono text-xs ${
                                        active ? 'text-[#E2E8F0]' : 'text-[#0F766E]'
                                      }`}
                                    >
                                      {item.pinyin}
                                      {item.counterpart ? ` · ${item.counterpart}` : ''}
                                    </div>
                                    <div
                                      className={`truncate text-xs ${
                                        active ? 'text-[#F8FAFC]/80' : 'text-[#475569]'
                                      }`}
                                    >
                                      {item.meaning}
                                    </div>
                                  </div>
                                </div>
                                <span
                                  className={`ml-2 shrink-0 font-mono text-[11px] tabular-nums ${
                                    active ? 'text-[#F8FAFC]/70' : 'text-[#64748B]'
                                  }`}
                                >
                                  {item.hsk3 ? `HSK ${item.hsk3 === 7 ? '7–9' : item.hsk3}` : 'Live'}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Right Main Specimen Stage (8 cols) */}
            <div className="p-6 sm:p-8 lg:col-span-8">
              {/* Active Multi-Character Word Card (when a full word like 喜欢 is selected) */}
              {activeWord && (
                <div
                  data-testid="active-word-card"
                  className="mb-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#0F766E]">
                        <span>WORD DEFINITION</span>
                        {activeWord.hsk3 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>
                              HSK 3.0 Level {activeWord.hsk3 === 7 ? '7–9' : activeWord.hsk3}
                            </span>
                          </>
                        )}
                        {activeWord.hsk2 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>HSK 2.0 Level {activeWord.hsk2}</span>
                          </>
                        )}
                      </div>

                      <div className="mt-2 flex flex-wrap items-baseline gap-3">
                        <h2 className="font-hanzi text-4xl font-semibold text-[#0F172A]">
                          {activeWord.simplified}
                        </h2>
                        {activeWord.traditional &&
                          activeWord.traditional !== activeWord.simplified && (
                            <span className="font-hanzi text-xl text-slate-500">
                              ({activeWord.traditional})
                            </span>
                          )}
                        <span className="font-mono text-base font-medium text-[#0F766E]">
                          {activeWord.pinyin}
                        </span>
                        <button
                          type="button"
                          onClick={() => void speakMandarin(activeWord.simplified)}
                          aria-label={`Pronounce ${activeWord.simplified}`}
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer transition-colors ${
                            speechState.activeText === activeWord.simplified &&
                            (speechState.status === 'loading' || speechState.status === 'playing')
                              ? 'border-[#0F766E] bg-[#0F766E] text-white'
                              : 'border-slate-300 bg-white text-[#0F172A] hover:border-[#0F766E]'
                          }`}
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <p
                        data-testid="active-word-meaning"
                        className="mt-2 text-sm leading-relaxed font-medium text-[#0F172A]"
                      >
                        {activeWord.meaning}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onPracticeChars(activeWord.simplified)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E] px-3 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#115E59] cursor-pointer"
                      >
                        <PenLine className="h-3.5 w-3.5" /> Practice Word
                      </button>
                      <button
                        type="button"
                        onClick={() => onWorksheetChars(activeWord.simplified)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] whitespace-nowrap hover:border-[#0F172A] cursor-pointer"
                      >
                        <FileText className="h-3.5 w-3.5" /> Worksheet
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectWord?.(null)}
                        aria-label="Close word view"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:border-slate-400 hover:text-[#0F172A] cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Character-by-Character Breakdown Strip */}
                  <div className="mt-4 border-t border-slate-200 pt-3.5">
                    <div className="text-[11px] font-medium text-slate-500">
                      Click any character in <span className="font-hanzi text-[#0F172A]">{activeWord.simplified}</span> to inspect its stroke order &amp; etymology below:
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {activeWordCharEntries.map(({ char, info }, idx) => {
                        const isInspecting = char === entry.char;
                        return (
                          <button
                            key={`${char}-${idx}`}
                            type="button"
                            data-testid={`word-char-tab-${char}`}
                            onClick={() => {
                              onSelectChar(char);
                              setLiveStrokeCount(null);
                            }}
                            className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                              isInspecting
                                ? 'border-[#0F172A] bg-[#0F172A] text-white'
                                : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#0F766E]'
                            }`}
                          >
                            <span className="font-hanzi text-xl font-medium">{char}</span>
                            <div className="min-w-0">
                              <div
                                className={`font-mono text-[11px] ${
                                  isInspecting ? 'text-[#2DD4BF]' : 'text-[#0F766E]'
                                }`}
                              >
                                {info?.pinyin ?? ''}
                              </div>
                              <div
                                className={`max-w-[140px] truncate text-[11px] ${
                                  isInspecting ? 'text-slate-300' : 'text-slate-500'
                                }`}
                              >
                                {info?.meaning.split(/[;,]/)[0] ?? ''}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Header Bar: Character + Pronunciation + S/T Switch + Actions */}
              <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 sm:flex-row sm:items-start">
                <div>
                  <div className="flex items-baseline gap-4">
                    <h2 className="font-hanzi text-5xl font-normal text-[#0F172A]">
                      {entry.char}
                    </h2>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-lg text-[#0F766E]">{entry.pinyin}</span>
                        <button
                          type="button"
                          onClick={() => void speakMandarin(entry.char)}
                          aria-label={`Listen to pronunciation of ${entry.char}`}
                          className={`inline-flex h-8 w-8 items-center justify-center border cursor-pointer transition-colors ${
                            speechState.activeText === entry.char &&
                            (speechState.status === 'loading' || speechState.status === 'playing')
                              ? 'border-[#0F766E] bg-[#0F766E] text-white'
                              : 'border-[#E2E8F0] text-[#0F172A] hover:border-[#0F172A]'
                          }`}
                        >
                          {speechState.activeText === entry.char &&
                          speechState.status === 'loading' ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Volume2 className="h-3.5 w-3.5" />
                          )}
                        </button>

                        {entry.counterpart && entry.counterpart !== entry.char && (
                          <button
                            type="button"
                            onClick={() => {
                              onSelectChar(entry.counterpart!);
                              setLiveStrokeCount(null);
                            }}
                            className="inline-flex items-center gap-1.5 border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                            title="Switch between Simplified and Traditional character"
                          >
                            <ArrowLeftRight className="h-3 w-3 text-[#0F766E]" />
                            <span>Variant:</span>
                            <span className="font-hanzi text-sm">{entry.counterpart}</span>
                          </button>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-[#0F172A]">{entry.meaning}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs text-[#475569] tabular-nums">
                    <span>Strokes: {liveStrokeCount ?? (entry.strokes || '—')}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Radical: {entry.radical} ({entry.radicalMeaning})
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Structure: {entry.structure}</span>
                    {entry.decomposition && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>IDS: {entry.decomposition}</span>
                      </>
                    )}
                    {entry.hsk3 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>HSK 3.0 Level {entry.hsk3 === 7 ? '7–9' : entry.hsk3}</span>
                      </>
                    )}
                    {entry.hsk2 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>HSK 2.0 Level {entry.hsk2}</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Primary Actions */}
                <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-nowrap">
                  <button
                    type="button"
                    onClick={() => onToggleSave(entry.char)}
                    className={`inline-flex items-center gap-1.5 border px-3 py-2 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      isSaved
                        ? 'border-[#0F766E] bg-[#0F766E] text-white'
                        : 'border-[#0F172A] bg-white text-[#0F172A] hover:bg-[#F1F5F9]'
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <BookmarkCheck className="h-3.5 w-3.5" /> Saved
                      </>
                    ) : (
                      <>
                        <Bookmark className="h-3.5 w-3.5" /> Save
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onPracticeChars(entry.char)}
                    className="rounded-lg inline-flex items-center gap-1.5 bg-[#0F172A] px-3 py-2 text-xs font-medium text-white whitespace-nowrap hover:bg-[#0F766E] cursor-pointer transition-colors"
                  >
                    <PenLine className="h-3.5 w-3.5" /> Practice
                  </button>
                  <button
                    type="button"
                    onClick={() => onWorksheetChars(entry.char)}
                    className="rounded-lg inline-flex items-center gap-1.5 border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#0F172A] whitespace-nowrap hover:border-[#0F172A] cursor-pointer transition-colors"
                  >
                    <FileText className="h-3.5 w-3.5" /> Worksheet
                  </button>
                </div>
              </div>

              {/* Interactive Canvas + Control Deck */}
              <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className="rounded-xl drafting-surface flex flex-col items-center justify-center border border-[#E2E8F0] p-6 md:col-span-5">
                  <HanziCanvas
                    ref={canvasRef}
                    char={entry.char}
                    size={260}
                    mode="animate"
                    gridStyle={gridStyle}
                    showOutline={showOutline}
                    highlightRadical={highlightRadical}
                    speed={speed}
                    autoAnimate
                    onDataLoaded={(count) => setLiveStrokeCount(count)}
                    testId="dictionary-hanzi-canvas"
                  />
                  <div className="mt-3 flex w-full max-w-[260px] items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => canvasRef.current?.animate()}
                      className="rounded-lg flex-1 inline-flex items-center justify-center gap-1.5 bg-[#0F172A] px-3 py-2 text-xs font-medium text-white hover:bg-[#0F766E] cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5" /> Replay Animation
                    </button>
                    <button
                      type="button"
                      onClick={() => void speakMandarin(entry.char, 0.7)}
                      className="rounded-lg inline-flex items-center gap-1.5 border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                    >
                      {speechState.activeText === entry.char &&
                      speechState.status === 'loading' ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : null}
                      Slow Audio
                    </button>
                  </div>
                </div>

                {/* Right Control & Decomposition Deck */}
                <div className="flex flex-col justify-between space-y-6 md:col-span-7">
                  {/* Display Parameters */}
                  <div className="space-y-4 border-b border-[#E2E8F0] pb-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0F172A]">Calligraphy Grid</span>
                      <div className="flex border border-[#E2E8F0]">
                        {(
                          [
                            { id: 'mizige', label: 'Mi Zi Ge' },
                            { id: 'tianzige', label: 'Tian Zi Ge' },
                            { id: 'huigongge', label: 'Hui Gong' },
                            { id: 'blank', label: 'Blank' },
                          ] as const
                        ).map((g) => (
                          <button
                            key={g.id}
                            type="button"
                            onClick={() => setGridStyle(g.id)}
                            className={`rounded-lg px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap cursor-pointer ${
                              gridStyle === g.id
                                ? 'bg-[#0F172A] text-white'
                                : 'bg-white text-[#475569] hover:text-[#0F172A]'
                            }`}
                          >
                            {g.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <label htmlFor="anim-speed" className="text-xs font-semibold text-[#0F172A]">
                        Animation Speed:{' '}
                        <span className="font-mono tabular-nums">{speed.toFixed(1)}x</span>
                      </label>
                      <input
                        id="anim-speed"
                        type="range"
                        min={0.5}
                        max={2.5}
                        step={0.25}
                        value={speed}
                        onChange={(e) => setSpeed(Number(e.target.value))}
                        className="w-40 accent-[#0F766E]"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0F172A]">Mandarin Speaker</span>
                      <div className="flex border border-[#E2E8F0]">
                        {(
                          [
                            { id: 'Kore', label: 'Putonghua · Female' },
                            { id: 'Puck', label: 'Putonghua · Male' },
                          ] as { id: MandarinVoice; label: string }[]
                        ).map((v) => (
                          <button
                            key={v.id}
                            type="button"
                            onClick={() => setPreferredVoice(v.id)}
                            className={`rounded-lg px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap cursor-pointer ${
                              speechState.voice === v.id
                                ? 'bg-[#0F172A] text-white'
                                : 'bg-white text-[#475569] hover:text-[#0F172A]'
                            }`}
                          >
                            {v.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-6 text-xs">
                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={showOutline}
                          onChange={(e) => setShowOutline(e.target.checked)}
                          className="accent-[#0F172A]"
                        />
                        <span>Show stroke outline</span>
                      </label>
                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={highlightRadical}
                          onChange={(e) => setHighlightRadical(e.target.checked)}
                          className="accent-[#0F766E]"
                        />
                        <span>Highlight radical in jade</span>
                      </label>
                    </div>
                  </div>

                  {/* Components & Etymology */}
                  <div>
                    <h3 className="text-xs font-semibold text-[#0F172A]">
                      Structural Components &amp; Origin
                    </h3>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {entry.components.map((comp, idx) => (
                        <button
                          key={`${comp.symbol}-${idx}`}
                          type="button"
                          onClick={() => {
                            if (/[\u4E00-\u9FFF]/.test(comp.symbol)) {
                              onSelectChar(comp.symbol);
                            }
                          }}
                          className="rounded-lg flex items-center gap-3 border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-left hover:border-[#0F172A] cursor-pointer"
                        >
                          <span className="font-hanzi text-2xl text-[#0F766E]">{comp.symbol}</span>
                          <div>
                            <div className="text-xs font-semibold text-[#0F172A]">{comp.role}</div>
                            <div className="text-[11px] text-[#475569]">{comp.gloss}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#475569]">
                      {entry.etymology}
                    </p>
                  </div>
                </div>
              </div>

              {/* Canonical Stroke-by-Stroke Sequence Strip */}
              <div className="mt-8 border-t border-[#E2E8F0] pt-6">
                <div className="mb-3 flex items-baseline justify-between">
                  <h3 className="text-xs font-semibold text-[#0F172A]">
                    Step-by-Step Stroke Order Breakdown
                  </h3>
                  <span className="font-mono text-[11px] text-[#64748B]">
                    Active stroke marked in jade
                  </span>
                </div>
                <StrokeSequenceStrip char={entry.char} frameSize={54} />
              </div>

              {/* Compound Word Examples (auto-populated from official HSK lexicon for all 9,574 chars) */}
              {compoundExamples.length > 0 && (
                <div className="mt-8 border-t border-[#E2E8F0] pt-6">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-xs font-semibold text-[#0F172A]">Common Compound Words</h3>
                    <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                      {compoundExamples.length} examples
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-1 border-t border-l border-[#E2E8F0] sm:grid-cols-2 lg:grid-cols-3">
                    {compoundExamples.map((ex) => (
                      <div
                        key={ex.word}
                        className="flex items-center justify-between gap-2 border-r border-b border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-colors hover:bg-white"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onSelectWord?.(ex.word);
                            const firstChar = extractChineseChars(ex.word)[0];
                            if (firstChar) {
                              onSelectChar(firstChar);
                              setLiveStrokeCount(null);
                            }
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="min-w-0 flex-1 text-left cursor-pointer"
                        >
                          <div className="font-hanzi text-xl text-[#0F172A] hover:text-[#0F766E]">
                            {ex.word}
                          </div>
                          <div className="font-mono text-xs text-[#0F766E]">{ex.pinyin}</div>
                          <div className="mt-0.5 truncate text-xs text-[#475569]">{ex.meaning}</div>
                        </button>
                        <button
                          type="button"
                          onClick={() => void speakMandarin(ex.word)}
                          aria-label={`Pronounce ${ex.word}`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Contextual Example Sentences (5 distinct sentence types & usages) */}
              <div className="mt-8 border-t border-[#E2E8F0] pt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-xs font-semibold text-[#0F172A]">
                      Example Sentences in Context
                    </h3>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      Five distinct usages — affirmative, negative, question, past/completed, and comparative or idiomatic
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                    {visibleSentences.length} of {exampleSentences.length} sentences
                  </span>
                </div>

                {/* Sentence-type filter row */}
                <div
                  role="group"
                  aria-label="Filter example sentences by usage type"
                  className="mt-3 flex flex-wrap gap-1.5"
                >
                  <button
                    type="button"
                    onClick={() => setSentenceFilter('All')}
                    className={`rounded-md border px-2.5 py-1 text-[11px] font-medium cursor-pointer transition-colors ${
                      sentenceFilter === 'All'
                        ? 'border-[#0F766E] bg-[#0F766E] text-white'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#0F172A] hover:text-[#0F172A]'
                    }`}
                  >
                    All ({exampleSentences.length})
                  </button>
                  {sentenceTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSentenceFilter(type)}
                      className={`rounded-md border px-2.5 py-1 text-[11px] font-medium cursor-pointer transition-colors ${
                        sentenceFilter === type
                          ? 'border-[#0F766E] bg-[#0F766E] text-white'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#0F172A] hover:text-[#0F172A]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                {/* Sentence Cards */}
                <div className="mt-4 divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
                  {visibleSentences.map((sent, idx) => {
                    const highlightParts = sent.highlight.split('...').filter(Boolean);
                    const renderHighlighted = () => {
                      const tokens = Array.from(sent.chinese);
                      const highlightedMask = new Array<boolean>(tokens.length).fill(false);
                      for (const part of highlightParts) {
                        const pos = sent.chinese.indexOf(part);
                        if (pos >= 0) {
                          for (let i = pos; i < pos + part.length; i += 1) {
                            highlightedMask[i] = true;
                          }
                        }
                      }
                      if (!highlightedMask.some(Boolean)) {
                        for (let i = 0; i < tokens.length; i += 1) {
                          if (tokens[i] === entry.char) highlightedMask[i] = true;
                        }
                      }
                      return tokens.map((ch, cIdx) =>
                        highlightedMask[cIdx] ? (
                          <span key={cIdx} className="font-semibold text-[#0F766E]">
                            {ch}
                          </span>
                        ) : (
                          <span key={cIdx}>{ch}</span>
                        )
                      );
                    };

                    return (
                      <div
                        key={sent.id}
                        className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] font-semibold text-[#64748B] tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#0F766E]">
                              {sent.type}
                            </span>
                            <span className="text-[11px] text-[#64748B]">· {sent.usageNote}</span>
                          </div>
                          <p className="mt-1.5 font-hanzi text-lg leading-relaxed text-[#0F172A]">
                            {renderHighlighted()}
                          </p>
                          <p className="mt-0.5 font-mono text-xs text-[#475569]">{sent.pinyin}</p>
                          <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                            {sent.english}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5 sm:pt-1">
                          <button
                            type="button"
                            onClick={() => void speakMandarin(sent.chinese)}
                            aria-label={`Listen to sentence ${idx + 1}`}
                            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-white px-2.5 text-xs font-medium text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                          >
                            <Volume2 className="h-3.5 w-3.5 text-[#0F766E]" /> Listen
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onPracticePassage
                                ? onPracticePassage(sent.chinese)
                                : onPracticeChars(sent.chinese)
                            }
                            aria-label={`Write sentence ${idx + 1}`}
                            className="inline-flex h-8 items-center gap-1 rounded-md border border-[#E2E8F0] bg-white px-2.5 text-xs font-medium text-[#475569] hover:border-[#0F172A] hover:text-[#0F172A] cursor-pointer"
                          >
                            <PenLine className="h-3.5 w-3.5" /> Write
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          SUB-TAB 2: COMPLETE 293 KANGXI RADICALS & COMPONENT INDEX
         ============================================================ */}
      {subTab === 'radicals' && (
        <section className="bg-white">
          {/* Complete Kangxi Radical Explorer (All 293 Radicals, 9,574 chars) */}
          <div className="grid grid-cols-1 border-b border-[#E2E8F0] lg:grid-cols-12">
            <div className="border-b border-[#E2E8F0] lg:col-span-5 lg:border-r lg:border-b-0">
              <div className="border-b border-[#E2E8F0] p-4">
                <div className="flex items-baseline justify-between">
                  <h2 className="font-editorial text-lg font-medium">
                    Complete Kangxi Radical Index
                  </h2>
                  <span className="font-mono text-xs text-[#475569] tabular-nums">
                    {filteredRadicals.length} radicals
                  </span>
                </div>
                <div className="relative mt-3">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                  <input
                    type="text"
                    value={radicalQuery}
                    onChange={(e) => setRadicalQuery(e.target.value)}
                    placeholder="Filter by radical (氵, 木), pinyin, or meaning (water, wood)..."
                    className="w-full border border-[#E2E8F0] bg-[#F8FAFC] py-2 pr-3 pl-9 text-xs text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0F172A] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {!radicalsList ? (
                <div className="flex items-center gap-2 p-6 text-xs text-[#475569]">
                  <Loader2 className="h-4 w-4 animate-spin text-[#0F766E]" /> Loading all 293
                  Kangxi radicals...
                </div>
              ) : (
                <div className="grid max-h-[540px] grid-cols-4 overflow-y-auto border-l border-[#E2E8F0] sm:grid-cols-6">
                  {filteredRadicals.map((rad) => {
                    const active = activeRadicalGroup?.r === rad.r;
                    return (
                      <button
                        key={rad.r}
                        type="button"
                        onClick={() => {
                          setSelectedRadicalSymbol(rad.r);
                          setRadicalShowAll(false);
                        }}
                        className={`flex flex-col items-center justify-center border-r border-b border-[#E2E8F0] py-3 px-1 transition-colors cursor-pointer ${
                          active ? 'bg-[#0F172A] text-white' : 'hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <span className="font-hanzi text-2xl">{rad.r}</span>
                        <span
                          className={`mt-1 font-mono text-[10px] tabular-nums ${
                            active ? 'text-[#F8FAFC]/70' : 'text-[#64748B]'
                          }`}
                        >
                          {rad.c}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Active Radical Full Character Grid */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              {activeRadicalGroup ? (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E8F0] pb-5">
                    <div className="flex items-baseline gap-4">
                      <span className="font-hanzi text-6xl text-[#0F766E]">
                        {activeRadicalGroup.r}
                      </span>
                      <div>
                        <div className="font-mono text-xs text-[#475569]">
                          {activeRadicalGroup.p || 'Radical'} ·{' '}
                          <span className="tabular-nums">
                            {activeRadicalGroup.c} characters in atlas
                          </span>
                        </div>
                        <h3 className="mt-1 font-editorial text-2xl font-medium text-[#0F172A]">
                          {activeRadicalGroup.m || `Radical ${activeRadicalGroup.r}`}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => onPracticeChars(activeRadicalGroup.chars.slice(0, 20))}
                        className="bg-[#0F172A] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#0F766E] cursor-pointer"
                      >
                        Drill Top 20
                      </button>
                      <button
                        type="button"
                        onClick={() => onWorksheetChars(activeRadicalGroup.chars.slice(0, 30))}
                        className="border border-[#0F172A] bg-white px-3.5 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer"
                      >
                        Print Top 30 Sheet
                      </button>
                    </div>
                  </div>

                  {(() => {
                    const allChars = Array.from(activeRadicalGroup.chars);
                    const visibleChars = radicalShowAll ? allChars : allChars.slice(0, 84);
                    return (
                      <>
                        <div className="mt-6 grid grid-cols-6 border-t border-l border-[#E2E8F0] sm:grid-cols-8 md:grid-cols-10">
                          {visibleChars.map((ch) => {
                            const tuple = fullDict?.[ch];
                            return (
                              <button
                                key={ch}
                                type="button"
                                onClick={() => {
                                  onSelectChar(ch);
                                  onSubTabChange('lookup');
                                }}
                                title={
                                  tuple ? `${ch} (${tuple[0]}) — ${tuple[1]}` : `Inspect ${ch}`
                                }
                                className="flex flex-col items-center justify-center border-r border-b border-[#E2E8F0] bg-[#F8FAFC] py-2.5 hover:bg-[#0F172A] hover:text-white cursor-pointer transition-colors"
                              >
                                <span className="font-hanzi text-xl">{ch}</span>
                                <span className="mt-0.5 font-mono text-[9px] opacity-65">
                                  {tuple?.[0] || ''}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                        {allChars.length > 84 && (
                          <div className="mt-4 flex items-center justify-between text-xs text-[#475569]">
                            <span className="font-mono tabular-nums">
                              Showing {visibleChars.length} of {allChars.length} characters under{' '}
                              {activeRadicalGroup.r}
                            </span>
                            <button
                              type="button"
                              onClick={() => setRadicalShowAll((s) => !s)}
                              className="border border-[#0F172A] px-3 py-1.5 font-medium text-[#0F172A] hover:bg-[#0F172A] hover:text-white cursor-pointer"
                            >
                              {radicalShowAll
                                ? 'Collapse to Top 84'
                                : `Show All ${allChars.length} Characters`}
                            </button>
                          </div>
                        )}
                      </>
                    );
                  })()}
                </>
              ) : null}
            </div>
          </div>

          {/* Curated High-Yield Component Families */}
          <div className="bg-white">
            <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-5 sm:px-10">
              <h2 className="font-editorial text-xl font-semibold">
                Featured Semantic &amp; Phonetic Component Families
              </h2>
            </div>
            <div className="grid grid-cols-1 bg-white md:grid-cols-2 lg:grid-cols-3">
              {COMPONENT_FAMILIES.map((fam) => (
                <div
                  key={fam.symbol}
                  className="flex flex-col justify-between border-r border-b border-[#E2E8F0] p-6"
                >
                  <div>
                    <div className="flex items-baseline justify-between">
                      <span className="font-hanzi text-4xl text-[#0F766E]">{fam.symbol}</span>
                      <span className="font-mono text-xs text-[#475569]">
                        {fam.role} · {fam.pinyin}
                      </span>
                    </div>
                    <h3 className="mt-3 font-editorial text-lg font-medium text-[#0F172A]">
                      {fam.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                      {fam.description}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E2E8F0] pt-4">
                    {fam.members.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => {
                          onSelectChar(ch);
                          onSubTabChange('lookup');
                        }}
                        className="flex h-9 w-9 items-center justify-center border border-[#E2E8F0] bg-[#F8FAFC] font-hanzi text-base text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          SUB-TAB 3: CHARACTER COMPARE (SIDE-BY-SIDE STROKE STUDY)
         ============================================================ */}
      {subTab === 'compare' && (
        <section className="bg-white">
          <div className="p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="flex-1">
                <label
                  htmlFor="compare-chars-input"
                  className="text-xs font-semibold text-[#0F172A]"
                >
                  Compare 2–4 Chinese Characters Side by Side (Simplified or Traditional)
                </label>
                <input
                  id="compare-chars-input"
                  type="text"
                  value={compareInput}
                  onChange={(e) => setCompareInput(e.target.value)}
                  placeholder="Enter up to 4 characters, e.g. 清请情晴 or 汉漢国國"
                  className="mt-2 w-full max-w-md border border-[#0F172A] bg-[#F8FAFC] px-3.5 py-2.5 font-hanzi text-lg text-[#0F172A] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {COMPARE_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setCompareInput(preset.chars.join(''))}
                    className="border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                  >
                    <span className="font-hanzi mr-1.5">{preset.chars.join(' ')}</span>
                    <span className="text-[#475569]">{preset.label}</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setCompareInput('汉漢国國')}
                  className="border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                >
                  <span className="font-hanzi mr-1.5">汉 漢 国 國</span>
                  <span className="text-[#475569]">Simplified vs Traditional</span>
                </button>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 divide-y divide-[#E2E8F0] border border-[#E2E8F0] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
              {compareChars.map((ch) => {
                const cEntry = resolveHanziEntry(ch, HANZI_CATALOG, fullDict)!;
                return (
                  <div key={ch} className="flex flex-col items-center p-6">
                    <div className="flex w-full items-baseline justify-between border-b border-[#E2E8F0] pb-3">
                      <span className="font-hanzi text-3xl text-[#0F172A]">{ch}</span>
                      <button
                        type="button"
                        onClick={() => void speakMandarin(ch)}
                        aria-label={`Pronounce ${ch}`}
                        className="inline-flex items-center gap-1 font-mono text-xs text-[#0F766E] hover:underline cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" /> {cEntry.pinyin}
                      </button>
                    </div>
                    <div className="my-5">
                      <HanziCanvas
                        char={ch}
                        size={170}
                        mode="animate"
                        gridStyle="mizige"
                        highlightRadical
                        autoAnimate
                      />
                    </div>
                    <p className="text-center text-xs font-medium text-[#0F172A]">
                      {cEntry.meaning}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#475569]">
                      Radical {cEntry.radical} · {cEntry.structure}
                    </p>
                    <div className="mt-4 flex w-full gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectChar(ch);
                          onSubTabChange('lookup');
                        }}
                        className="flex-1 border border-[#E2E8F0] py-1.5 text-xs text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                      >
                        Inspect
                      </button>
                      <button
                        type="button"
                        onClick={() => onPracticeChars(ch)}
                        className="flex-1 bg-[#0F172A] py-1.5 text-xs text-white hover:bg-[#0F766E] cursor-pointer"
                      >
                        Practice
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          SUB-TAB 4: FULL INTERACTIVE MANDARIN PINYIN CHART (405 SYLLABLES)
         ============================================================ */}
      {subTab === 'pinyin-chart' && (
        <section className="bg-white">
          {/* 4-Tone Interactive Inspector Studio */}
          <div className="border-b border-[#E2E8F0] bg-white p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-5 lg:flex-row lg:items-center">
              <div>
                <p className="font-mono text-xs text-[#0F766E]">
                  Interactive Putonghua Phonology · 405 Valid Syllables
                </p>
                <h2 className="mt-1 font-editorial text-2xl font-medium">
                  Mandarin Pinyin Chart &amp; Four-Tone Audio Studio
                </h2>
                <p className="mt-1 text-xs text-[#475569]">
                  Select any syllable in the matrix below to hear all four tones in authentic
                  Beijing Putonghua and inspect characters sharing that pronunciation.
                </p>
              </div>

              {/* 4-Tone Selector + Audio Triggers */}
              <div className="grid grid-cols-4 border border-[#0F172A]">
                {([1, 2, 3, 4] as const).map((t) => {
                  const marked = applyToneMark(selectedSyllable, t);
                  const count = toneMatches[t].length;
                  const active = selectedTone === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => handlePlayTone(t)}
                      className={`flex flex-col items-center border-r border-[#E2E8F0] px-4 py-2.5 last:border-r-0 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0F766E] text-white'
                          : 'bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <span className="flex items-center gap-1 font-mono text-base font-medium">
                        {marked}
                        <Volume2 className="h-3 w-3 opacity-80" />
                      </span>
                      <span
                        className={`mt-0.5 font-mono text-[10px] tabular-nums ${
                          active ? 'text-white/80' : 'text-[#64748B]'
                        }`}
                      >
                        Tone {t} · {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Matching Characters for Selected Tone */}
            <div className="mt-5">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-xs text-[#475569]">
                  Characters pronounced <strong className="text-[#0F766E]">{activeToneSyllable}</strong>{' '}
                  (click any character to inspect stroke order)
                </span>
                <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                  {toneMatches[selectedTone].length} characters shown
                </span>
              </div>

              {toneMatches[selectedTone].length === 0 ? (
                <p className="mt-3 text-xs text-[#64748B]">
                  No common single character carries Tone {selectedTone} for “{selectedSyllable}”.
                  Try another tone above.
                </p>
              ) : (
                <div className="mt-3 flex flex-wrap gap-2">
                  {toneMatches[selectedTone].map((item) => (
                    <button
                      key={item.char}
                      type="button"
                      onClick={() => {
                        onSelectChar(item.char);
                        onSubTabChange('lookup');
                      }}
                      className="rounded-lg flex items-center gap-2 border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-left hover:border-[#0F172A] hover:bg-white cursor-pointer"
                    >
                      <span className="font-hanzi text-xl text-[#0F172A]">{item.char}</span>
                      <span className="max-w-[110px] truncate text-[11px] text-[#475569]">
                        {item.meaning.split(/[;,]/)[0]}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Complete Initials x Finals Scrollable Architectural Table */}
          <div className="overflow-x-auto bg-white">
            <table className="w-full border-collapse text-center font-mono text-xs">
              <thead>
                <tr className="border-b border-[#0F172A] bg-[#F8FAFC]">
                  <th className="sticky left-0 z-10 border-r border-[#0F172A] bg-[#0F172A] px-3 py-2.5 text-left text-[11px] font-medium text-white">
                    Init \ Final
                  </th>
                  {PINYIN_FINALS.map((fin) => (
                    <th
                      key={fin}
                      className="border-r border-[#E2E8F0] px-2.5 py-2.5 font-medium text-[#0F172A]"
                    >
                      {fin}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {PINYIN_INITIALS.map((init) => (
                  <tr key={init || 'zero'} className="hover:bg-[#F8FAFC]/60">
                    <th className="sticky left-0 z-10 border-r border-[#0F172A] bg-[#F8FAFC] px-3 py-2 text-left font-semibold text-[#0F172A]">
                      {init || '∅'}
                    </th>
                    {PINYIN_FINALS.map((fin) => {
                      const syl = VALID_PINYIN_CELLS[`${init}|${fin}`];
                      if (!syl) {
                        return (
                          <td
                            key={`${init}|${fin}`}
                            className="border-r border-[#E2E8F0]/60 bg-[#F8FAFC]/40 px-1.5 py-2 text-[#E2E8F0]"
                          >
                            ·
                          </td>
                        );
                      }
                      const active = selectedSyllable === syl;
                      return (
                        <td key={`${init}|${fin}`} className="border-r border-[#E2E8F0] p-0">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedSyllable(syl);
                              setSelectedTone(1);
                              const firstMatches = findCharsByTonePinyin(
                                applyToneMark(syl, 1),
                                fullDict
                              );
                              if (firstMatches.length > 0) {
                                void speakMandarin(firstMatches[0].char, 0.85);
                              }
                            }}
                            className={`h-full w-full px-2 py-2 transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#0F766E] font-semibold text-white'
                                : 'text-[#0F172A] hover:bg-[#0F172A] hover:text-white'
                            }`}
                          >
                            {syl}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* ============================================================
          SUB-TAB 5: SIMPLIFIED <-> TRADITIONAL STUDIO (/traditional)
         ============================================================ */}
      {subTab === 'traditional' && (
        <section className="bg-white">
          {/* Top Split: Side-by-Side Animated Stroke Comparison + Live Text Converter */}
          <div className="grid grid-cols-1 border-b border-[#E2E8F0] lg:grid-cols-12 lg:divide-x lg:divide-[#E2E8F0]">
            {/* Left 7 Cols: Side-by-Side Simplified <-> Traditional Stroke Animator */}
            <div className="bg-white p-6 sm:p-10 lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
                <div>
                  <p className="font-mono text-xs text-[#0F766E]">
                    Side-by-Side Stroke Order · {allScriptPairs.length.toLocaleString()} Pairs
                  </p>
                  <h2 className="mt-1 font-editorial text-2xl font-medium">
                    <span className="font-hanzi">{activeScriptPair.simplified}</span>
                    <span className="mx-2 text-[#64748B]">↔</span>
                    <span className="font-hanzi">{activeScriptPair.traditional}</span>
                    <span className="ml-3 font-mono text-base text-[#0F766E]">
                      {activeScriptPair.pinyin}
                    </span>
                  </h2>
                  <p className="mt-1 text-xs text-[#475569]">{activeScriptPair.meaning}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void speakMandarin(activeScriptPair.simplified)}
                    className="rounded-lg inline-flex items-center gap-1.5 border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-[#0F766E]" /> Listen
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onPracticeChars(
                        `${activeScriptPair.simplified}${activeScriptPair.traditional}`
                      )
                    }
                    className="rounded-lg inline-flex items-center gap-1.5 bg-[#0F172A] px-3 py-2 text-xs font-medium text-white hover:bg-[#0F766E] cursor-pointer"
                  >
                    <PenLine className="h-3.5 w-3.5" /> Practice Both
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Simplified Specimen */}
                <div className="flex flex-col items-center border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                  <div className="flex w-full items-center justify-between text-xs">
                    <span className="font-mono text-[#475569]">Simplified (简体)</span>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectChar(activeScriptPair.simplified);
                        onSubTabChange('lookup');
                      }}
                      className="text-[#0F766E] hover:underline cursor-pointer"
                    >
                      Inspect {activeScriptPair.simplified} →
                    </button>
                  </div>
                  <div className="mt-4">
                    <HanziCanvas
                      key={`simp-${activeScriptPair.simplified}`}
                      char={activeScriptPair.simplified}
                      size={188}
                      mode="animate"
                      gridStyle="mizige"
                      showOutline
                      highlightRadical
                      autoAnimate
                    />
                  </div>
                </div>

                {/* Traditional Specimen */}
                <div className="flex flex-col items-center border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                  <div className="flex w-full items-center justify-between text-xs">
                    <span className="font-mono text-[#0F766E]">Traditional (繁體)</span>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectChar(activeScriptPair.traditional);
                        onSubTabChange('lookup');
                      }}
                      className="text-[#0F766E] hover:underline cursor-pointer"
                    >
                      Inspect {activeScriptPair.traditional} →
                    </button>
                  </div>
                  <div className="mt-4">
                    <HanziCanvas
                      key={`trad-${activeScriptPair.traditional}`}
                      char={activeScriptPair.traditional}
                      size={188}
                      mode="animate"
                      gridStyle="mizige"
                      showOutline
                      highlightRadical
                      autoAnimate
                    />
                  </div>
                </div>
              </div>

              {/* Quick Iconic Pair Presets */}
              <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-[#E2E8F0] pt-4">
                <span className="mr-1 font-mono text-[11px] text-[#64748B]">Iconic pairs:</span>
                {['汉', '国', '爱', '学', '书', '龙', '语', '车', '门', '乐', '听', '风'].map(
                  (simp) => {
                    const pair = allScriptPairs.find((p) => p.simplified === simp);
                    if (!pair) return null;
                    const active = activeScriptPair.simplified === simp;
                    return (
                      <button
                        key={simp}
                        type="button"
                        onClick={() => setSelectedPairSimp(simp)}
                        className={`border px-2.5 py-1 font-hanzi text-sm cursor-pointer transition-colors ${
                          active
                            ? 'border-[#0F766E] bg-[#0F766E] text-white'
                            : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#0F172A]'
                        }`}
                      >
                        {pair.simplified}↔{pair.traditional}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {/* Right 5 Cols: Instant Simplified <-> Traditional Text Converter */}
            <div className="flex flex-col justify-between border-t border-[#E2E8F0] bg-white p-6 sm:p-10 lg:col-span-5 lg:border-t-0">
              <div>
                <p className="font-mono text-xs text-[#475569]">Instant Script Converter</p>
                <h2 className="mt-1 font-editorial text-2xl font-medium">
                  Simplified ↔ Traditional Converter
                </h2>
                <div className="mt-4 grid grid-cols-2 border border-[#0F172A]">
                  <button
                    type="button"
                    onClick={() => setScriptDirection('traditional')}
                    className={`py-2 text-xs font-semibold cursor-pointer ${
                      scriptDirection === 'traditional'
                        ? 'bg-[#0F172A] text-white'
                        : 'bg-white text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    Simplified → Traditional
                  </button>
                  <button
                    type="button"
                    onClick={() => setScriptDirection('simplified')}
                    className={`py-2 text-xs font-semibold cursor-pointer ${
                      scriptDirection === 'simplified'
                        ? 'bg-[#0F172A] text-white'
                        : 'bg-white text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    Traditional → Simplified
                  </button>
                </div>

                <label htmlFor="script-converter-input" className="mt-4 block text-xs font-semibold">
                  Source Chinese Text
                </label>
                <textarea
                  id="script-converter-input"
                  rows={3}
                  value={scriptText}
                  onChange={(e) => setScriptText(e.target.value)}
                  className="mt-2 w-full border border-[#E2E8F0] bg-[#F8FAFC] p-3 font-hanzi text-base text-[#0F172A] focus:border-[#0F172A] focus:bg-white focus:outline-none"
                />

                <div className="mt-4 flex items-center justify-between text-xs font-semibold">
                  <span>
                    Converted Output ({scriptDirection === 'traditional' ? '繁體中文' : '简体中文'})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setScriptText(convertedScriptText);
                      setScriptDirection((d) =>
                        d === 'traditional' ? 'simplified' : 'traditional'
                      );
                    }}
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-normal text-[#0F766E] hover:underline cursor-pointer"
                  >
                    <ArrowLeftRight className="h-3 w-3" /> Swap
                  </button>
                </div>
                <div className="mt-2 min-h-[84px] border border-[#E2E8F0] bg-[#F8FAFC] p-3 font-hanzi text-lg leading-relaxed text-[#0F172A]">
                  {convertedScriptText}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-4">
                <button
                  type="button"
                  onClick={() => void speakMandarin(convertedScriptText.slice(0, 60))}
                  className="rounded-lg inline-flex items-center gap-1.5 border border-[#0F172A] bg-white px-3 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5 text-[#0F766E]" /> Read Aloud
                </button>
                <button
                  type="button"
                  onClick={() => onPracticeChars(convertedScriptText)}
                  className="rounded-lg inline-flex items-center gap-1.5 bg-[#0F172A] px-3 py-2 text-xs font-medium text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  <PenLine className="h-3.5 w-3.5" /> Practice Converted
                </button>
                <button
                  type="button"
                  onClick={() => onWorksheetChars(convertedScriptText)}
                  className="rounded-lg inline-flex items-center gap-1.5 border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" /> Print Sheet
                </button>
              </div>
            </div>
          </div>

          {/* Searchable Simplified <-> Traditional Pair Directory */}
          <div className="bg-white">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-5 sm:flex-row sm:items-center sm:px-10">
              <div>
                <h3 className="font-editorial text-xl font-medium">
                  Simplified ↔ Traditional Character Pair Atlas
                </h3>
                <p className="mt-0.5 text-xs text-[#475569]">
                  Click any pair to animate both Simplified and Traditional stroke orders side by side.
                </p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <input
                  type="text"
                  value={pairSearch}
                  onChange={(e) => setPairSearch(e.target.value)}
                  placeholder="Filter by Hanzi, pinyin, meaning..."
                  className="w-full border border-[#E2E8F0] bg-[#F8FAFC] py-2 pr-3 pl-9 text-xs text-[#0F172A] focus:border-[#0F172A] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 border-l border-[#E2E8F0] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {filteredScriptPairs.map((pair) => {
                const active = activeScriptPair.simplified === pair.simplified;
                return (
                  <button
                    key={pair.simplified}
                    type="button"
                    onClick={() => setSelectedPairSimp(pair.simplified)}
                    className={`flex flex-col items-start border-r border-b border-[#E2E8F0] p-4 text-left cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#0F172A] text-white'
                        : 'bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex w-full items-baseline justify-between">
                      <span className="font-hanzi text-2xl">
                        {pair.simplified}
                        <span className="mx-1 text-xs opacity-50">↔</span>
                        {pair.traditional}
                      </span>
                      <span
                        className={`font-mono text-[11px] ${
                          active ? 'text-[#FF8A80]' : 'text-[#0F766E]'
                        }`}
                      >
                        {pair.pinyin}
                      </span>
                    </div>
                    <span
                      className={`mt-1.5 line-clamp-1 text-[11px] ${
                        active ? 'text-white/75' : 'text-[#475569]'
                      }`}
                    >
                      {pair.meaning.split(/[;,]/)[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
