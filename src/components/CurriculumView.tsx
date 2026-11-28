import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Loader2,
  PenLine,
  Search,
  Trash2,
  Volume2,
} from 'lucide-react';
import {
  HANZI_CATALOG,
  HSK_LEVEL_SUMMARIES,
  TEXTBOOK_SERIES,
} from '../data/hanziCatalog';
import { CLASSIC_POEMS, type ClassicPoem } from '../data/poetryAndPinyin';
import {
  buildFullTextbookLessons,
  getLoadedHanziDict,
  getLoadedHskVocab,
  loadFullHanziDict,
  loadFullHskVocab,
  subscribeDictReady,
  type FullHanziDict,
  type HskVocabEntry,
} from '../utils/datasetLoader';
import {
  convertToPinyinTokens,
  extractChineseChars,
  resolveHanziEntry,
  type SrsRecord,
} from '../utils/hanziLogic';
import { speakMandarin } from '../utils/speech';
import { GrammarView } from './GrammarView';
import { ReadingLibraryView } from './ReadingLibraryView';

export type CurriculumSubTab = 'hsk' | 'grammar' | 'reading' | 'courses' | 'poetry' | 'vault';

interface CurriculumViewProps {
  subTab: CurriculumSubTab;
  onSubTabChange: (tab: CurriculumSubTab) => void;
  selectedHskLevel: number;
  onSelectHskLevel: (level: number) => void;
  selectedCourseId: string;
  onSelectCourseId: (courseId: string) => void;
  savedChars: string[];
  srsMap: Record<string, SrsRecord>;
  onToggleSave: (char: string) => void;
  onAddSavedChars: (chars: string[]) => void;
  onOpenChar: (char: string) => void;
  onPracticeChars: (chars: string) => void;
  onPracticePassage: (text: string) => void;
  onWorksheetChars: (chars: string) => void;
}

const PAGE_SIZE = 50;

export function CurriculumView({
  subTab,
  onSubTabChange,
  selectedHskLevel,
  onSelectHskLevel,
  selectedCourseId,
  onSelectCourseId,
  savedChars,
  srsMap,
  onToggleSave,
  onAddSavedChars,
  onOpenChar,
  onPracticeChars,
  onPracticePassage,
  onWorksheetChars,
}: CurriculumViewProps) {
  const [hskStandard, setHskStandard] = useState<'3.0' | '2.0'>('3.0');
  const [scriptMode, setScriptMode] = useState<'simplified' | 'traditional'>('simplified');
  const [hskSearch, setHskSearch] = useState('');
  const [hskPage, setHskPage] = useState(1);

  const [fullVocab, setFullVocab] = useState<HskVocabEntry[] | null>(getLoadedHskVocab);
  const [fullDict, setFullDict] = useState<FullHanziDict | null>(getLoadedHanziDict);

  // Textbook selection
  const [selectedBookLabel, setSelectedBookLabel] = useState<string>('');
  const [selectedLessonIndex, setSelectedLessonIndex] = useState<number>(0);

  // Tang Poetry library
  const [poetFilter, setPoetFilter] = useState<string>('all');
  const [selectedPoemId, setSelectedPoemId] = useState<string>(CLASSIC_POEMS[0].id);

  // Vault quick-add
  const [vaultAddInput, setVaultAddInput] = useState('');

  useEffect(() => {
    const unsub = subscribeDictReady(() => setFullDict(getLoadedHanziDict()));
    if (!getLoadedHanziDict()) {
      void loadFullHanziDict().then(setFullDict).catch(() => {});
    }
    if (!getLoadedHskVocab()) {
      void loadFullHskVocab().then(setFullVocab).catch(() => {});
    }
    return unsub;
  }, []);

  // Reset pagination whenever level/standard/search changes
  useEffect(() => {
    setHskPage(1);
  }, [selectedHskLevel, hskStandard, hskSearch]);

  // Compute exact counts per level from the official implemented HSK 3.0 & 2.0 dataset
  const levelCounts = useMemo(() => {
    const map: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };
    if (!fullVocab) return map;
    for (const item of fullVocab) {
      const lv = hskStandard === '3.0' ? item.hsk3 : item.hsk2;
      if (lv >= 1 && lv <= 7) map[lv] = (map[lv] || 0) + 1;
    }
    return map;
  }, [fullVocab, hskStandard]);

  const filteredHskEntries = useMemo(() => {
    if (!fullVocab) return [];
    const q = hskSearch.trim().toLowerCase();
    return fullVocab.filter((item) => {
      const lv = hskStandard === '3.0' ? item.hsk3 : item.hsk2;
      if (lv !== selectedHskLevel) return false;
      if (!q) return true;
      return (
        item.simplified.includes(q) ||
        item.traditional.includes(q) ||
        item.pinyin.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q)
      );
    });
  }, [fullVocab, hskStandard, selectedHskLevel, hskSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredHskEntries.length / PAGE_SIZE));
  const safePage = Math.min(hskPage, totalPages);
  const pageEntries = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredHskEntries.slice(start, start + PAGE_SIZE);
  }, [filteredHskEntries, safePage]);

  const activeCourse =
    TEXTBOOK_SERIES.find((c) => c.id === selectedCourseId) || TEXTBOOK_SERIES[0];

  const generatedLessons = useMemo(() => {
    if (!fullVocab) return [];
    return buildFullTextbookLessons(activeCourse.id, fullVocab);
  }, [activeCourse.id, fullVocab]);

  const courseBooks = useMemo(() => {
    const labels = Array.from(new Set(generatedLessons.map((l) => l.bookLabel)));
    return labels;
  }, [generatedLessons]);

  const effectiveBookLabel =
    selectedBookLabel && courseBooks.includes(selectedBookLabel)
      ? selectedBookLabel
      : courseBooks[0] || '';

  const lessonsInBook = useMemo(
    () => generatedLessons.filter((l) => l.bookLabel === effectiveBookLabel),
    [generatedLessons, effectiveBookLabel]
  );

  const activeLesson = lessonsInBook[selectedLessonIndex] || lessonsInBook[0] || null;

  const filteredPoems = useMemo(() => {
    if (poetFilter === 'all') return CLASSIC_POEMS;
    if (poetFilter === 'other') {
      return CLASSIC_POEMS.filter(
        (p) => !['Li Bai', 'Wang Wei', 'Du Mu', 'Du Fu'].includes(p.poet)
      );
    }
    return CLASSIC_POEMS.filter((p) => p.poet === poetFilter);
  }, [poetFilter]);

  const activePoem: ClassicPoem =
    CLASSIC_POEMS.find((p) => p.id === selectedPoemId) || filteredPoems[0] || CLASSIC_POEMS[0];

  const savedEntries = useMemo(
    () =>
      savedChars
        .map((ch) => resolveHanziEntry(ch, HANZI_CATALOG, fullDict))
        .filter((e): e is NonNullable<typeof e> => e !== null),
    [savedChars, fullDict]
  );

  const handleExportCsv = () => {
    const rows = [
      ['Character', 'Pinyin', 'Meaning', 'Radical', 'HSK 3.0', 'HSK 2.0'],
      ...savedEntries.map((e) => [
        e.char,
        e.pinyin,
        `"${e.meaning.replace(/"/g, '""')}"`,
        e.radical,
        e.hsk3 ? String(e.hsk3 === 7 ? '7-9' : e.hsk3) : '',
        e.hsk2 ? String(e.hsk2) : '',
      ]),
    ];
    const csv = '\uFEFF' + rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'zixing-my-vocabulary.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleAddToVault = (e: React.FormEvent) => {
    e.preventDefault();
    const chars = extractChineseChars(vaultAddInput, true);
    if (chars.length > 0) {
      onAddSavedChars(chars);
      setVaultAddInput('');
    }
  };

  const totalHskCount =
    hskStandard === '3.0'
      ? Object.values(levelCounts).reduce((a, b) => a + b, 0)
      : [1, 2, 3, 4, 5, 6].reduce((a, lv) => a + (levelCounts[lv] || 0), 0);

  return (
    <div className="w-full bg-white text-[#0F172A]">
      {/* Modern Platform Workspace Header */}
      <div className="border-b border-slate-200 bg-white px-6 py-7 sm:px-8">
        <p className="text-xs font-medium text-[#0F766E]">
          Official HSK 3.0 (11,000 Words) · 112 HSK Grammar Patterns · 700 Graded Readings
          (100/Level) · 8 Textbooks · 16 Tang Poems
        </p>
        <h1 className="mt-1.5 font-editorial text-2xl font-bold text-[#0F172A] sm:text-3xl">
          HSK Curriculum, Grammar, Reading &amp; Courses
        </h1>
      </div>

      {/* Sleek Segmented Workspace Sub-Tab Bar */}
      <div
        role="tablist"
        aria-label="Curriculum sections"
        className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-200 bg-slate-50 px-6 py-2.5 sm:px-8"
      >
        {(
          [
            { id: 'hsk', label: 'HSK 3.0 & 2.0' },
            { id: 'grammar', label: 'HSK Grammar (112)' },
            { id: 'reading', label: 'Graded Reading (700)' },
            { id: 'courses', label: '8 Textbook Courses' },
            { id: 'poetry', label: `Tang Poetry (${CLASSIC_POEMS.length})` },
            { id: 'vault', label: `My Vocabulary (${savedChars.length})` },
          ] as { id: CurriculumSubTab; label: string }[]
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

      {subTab === 'grammar' && (
        <GrammarView
          selectedHskLevel={selectedHskLevel}
          onSelectHskLevel={onSelectHskLevel}
          onPracticePassage={onPracticePassage}
        />
      )}

      {subTab === 'reading' && (
        <ReadingLibraryView
          selectedHskLevel={selectedHskLevel}
          onSelectHskLevel={onSelectHskLevel}
          savedChars={savedChars}
          srsMap={srsMap}
          onToggleSave={onToggleSave}
          onAddSavedChars={onAddSavedChars}
          onOpenChar={onOpenChar}
          onPracticePassage={onPracticePassage}
        />
      )}

      {/* ============================================================
          SUB-TAB 1: OFFICIAL IMPLEMENTED HSK 3.0 (11,000) & HSK 2.0
         ============================================================ */}
      {subTab === 'hsk' && (
        <section className="bg-white">
          {/* Controls Bar: HSK Standard + Script Toggle + Search */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] bg-white px-6 py-5 sm:px-10 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex border border-[#E2E8F0] bg-[#F8FAFC] p-1">
                {(['3.0', '2.0'] as const).map((ver) => (
                  <button
                    key={ver}
                    type="button"
                    onClick={() => {
                      setHskStandard(ver);
                      if (ver === '2.0' && selectedHskLevel === 7) onSelectHskLevel(6);
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      hskStandard === ver
                        ? 'bg-[#0F172A] text-white'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {ver === '3.0' ? 'HSK 3.0 (Implemented)' : 'HSK 2.0'}
                  </button>
                ))}
              </div>

              <div className="flex border border-[#E2E8F0] bg-[#F8FAFC] p-1">
                {(
                  [
                    { id: 'simplified', label: '简体 Simplified' },
                    { id: 'traditional', label: '繁體 Traditional' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setScriptMode(m.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      scriptMode === m.id
                        ? 'bg-[#0F172A] text-white'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <span className="font-mono text-xs text-[#475569] tabular-nums">
                {fullVocab
                  ? `${totalHskCount.toLocaleString()} official HSK ${hskStandard} words loaded`
                  : 'Loading complete HSK dataset...'}
              </span>
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="text"
                value={hskSearch}
                onChange={(e) => setHskSearch(e.target.value)}
                placeholder="Search word, pinyin, or English..."
                className="w-full border border-[#E2E8F0] bg-[#F8FAFC] py-2 pr-3 pl-9 text-xs text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0F172A] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Level Band Matrix (With Real Complete Counts) */}
          <div className="grid grid-cols-2 border-b border-[#E2E8F0] bg-white sm:grid-cols-4 lg:grid-cols-7">
            {HSK_LEVEL_SUMMARIES.filter((s) => hskStandard === '3.0' || s.level <= 6).map((lvl) => {
              const active = selectedHskLevel === lvl.level;
              const realCount = levelCounts[lvl.level] || 0;
              return (
                <button
                  key={lvl.level}
                  type="button"
                  onClick={() => onSelectHskLevel(lvl.level)}
                  className={`flex flex-col justify-between border-r border-b border-[#E2E8F0] p-5 text-left transition-colors cursor-pointer lg:border-b-0 ${
                    active ? 'bg-[#0F172A] text-white' : 'hover:bg-[#F8FAFC]'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] uppercase ${
                      active ? 'text-white/65' : 'text-[#64748B]'
                    }`}
                  >
                    {lvl.band}
                  </span>
                  <span className="mt-1 font-editorial text-lg font-semibold">
                    HSK {lvl.level === 7 ? '7–9' : lvl.level}
                  </span>
                  <span
                    className={`mt-1 font-mono text-[11px] tabular-nums ${
                      active ? 'text-white/80' : 'text-[#0F766E]'
                    }`}
                  >
                    {fullVocab ? `${realCount.toLocaleString()} words` : '—'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Level Action & Pagination Header */}
          <div className="bg-white">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4 sm:px-10">
              <div>
                <h2 className="font-editorial text-xl font-medium">
                  HSK {hskStandard} · Level {selectedHskLevel === 7 ? '7–9' : selectedHskLevel} Complete
                  Wordlist
                </h2>
                <p className="mt-0.5 font-mono text-xs text-[#475569] tabular-nums">
                  {filteredHskEntries.length.toLocaleString()} entries · Page {safePage} of{' '}
                  {totalPages}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={pageEntries.length === 0}
                  onClick={() =>
                    onPracticeChars(
                      extractChineseChars(
                        pageEntries.map((e) => e.simplified).join(''),
                        true
                      )
                        .slice(0, 40)
                        .join('')
                    )
                  }
                  className="rounded-lg inline-flex items-center gap-1.5 bg-[#0F172A] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#0F766E] disabled:opacity-40 cursor-pointer"
                >
                  <PenLine className="h-3.5 w-3.5" /> Drill Page Characters
                </button>
                <button
                  type="button"
                  disabled={pageEntries.length === 0}
                  onClick={() =>
                    onWorksheetChars(
                      extractChineseChars(
                        pageEntries.map((e) => e.simplified).join(''),
                        true
                      )
                        .slice(0, 60)
                        .join('')
                    )
                  }
                  className="rounded-lg inline-flex items-center gap-1.5 border border-[#0F172A] bg-white px-3.5 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9] disabled:opacity-40 cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" /> Print Page Worksheet
                </button>
              </div>
            </div>

            {!fullVocab ? (
              <div className="flex items-center gap-2 p-8 text-sm text-[#475569]">
                <Loader2 className="h-4 w-4 animate-spin text-[#0F766E]" /> Loading official HSK
                3.0 (11,000 words) &amp; HSK 2.0 entries...
              </div>
            ) : pageEntries.length === 0 ? (
              <div className="p-8 text-sm text-[#475569]">
                No vocabulary matched “{hskSearch}” in HSK {hskStandard} Level{' '}
                {selectedHskLevel === 7 ? '7–9' : selectedHskLevel}.
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-mono text-[11px] uppercase tracking-wider text-[#475569]">
                      <tr>
                        <th className="px-5 py-3 font-medium">#</th>
                        <th className="px-5 py-3 font-medium">Word</th>
                        <th className="px-5 py-3 font-medium">Pinyin</th>
                        <th className="px-5 py-3 font-medium">Meaning</th>
                        <th className="px-5 py-3 font-medium">Radical</th>
                        <th className="px-5 py-3 text-right font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {pageEntries.map((item, idx) => {
                        const displayWord =
                          scriptMode === 'traditional' ? item.traditional : item.simplified;
                        const firstChar = extractChineseChars(displayWord)[0] || item.simplified[0];
                        const isSaved = savedChars.includes(firstChar);
                        const globalIndex = (safePage - 1) * PAGE_SIZE + idx + 1;

                        return (
                          <tr
                            key={`${item.simplified}-${idx}`}
                            className="hover:bg-[#F8FAFC]/70"
                          >
                            <td className="px-5 py-3 font-mono text-xs text-[#64748B] tabular-nums">
                              {globalIndex}
                            </td>
                            <td className="px-5 py-3">
                              <button
                                type="button"
                                onClick={() => onOpenChar(firstChar)}
                                className="font-hanzi text-2xl text-[#0F172A] hover:text-[#0F766E] cursor-pointer"
                              >
                                {displayWord}
                              </button>
                              {item.traditional !== item.simplified && (
                                <span className="ml-2 font-hanzi text-xs text-[#64748B]">
                                  ({scriptMode === 'traditional' ? item.simplified : item.traditional})
                                </span>
                              )}
                            </td>
                            <td className="px-5 py-3 font-mono text-xs text-[#0F766E]">
                              {item.pinyin}
                            </td>
                            <td className="max-w-md px-5 py-3 text-xs text-[#0F172A]">
                              {item.meaning}
                            </td>
                            <td className="px-5 py-3 font-hanzi text-base text-[#475569]">
                              {item.radical || '—'}
                            </td>
                            <td className="px-5 py-3 text-right">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => void speakMandarin(item.simplified)}
                                  aria-label={`Pronounce ${displayWord}`}
                                  className="flex h-8 w-8 items-center justify-center border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                                >
                                  <Volume2 className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onToggleSave(firstChar)}
                                  aria-label={`Bookmark ${firstChar}`}
                                  className={`flex h-8 w-8 items-center justify-center border cursor-pointer ${
                                    isSaved
                                      ? 'border-[#0F766E] bg-[#0F766E] text-white'
                                      : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0F172A]'
                                  }`}
                                >
                                  {isSaved ? (
                                    <BookmarkCheck className="h-3.5 w-3.5" />
                                  ) : (
                                    <Bookmark className="h-3.5 w-3.5" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onOpenChar(firstChar)}
                                  className="border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                                >
                                  Strokes
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onPracticeChars(item.simplified)}
                                  className="bg-[#0F172A] px-2.5 py-1.5 text-xs text-white hover:bg-[#0F766E] cursor-pointer"
                                >
                                  Drill
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Bar */}
                {totalPages > 1 && (
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
                    <span className="font-mono text-xs text-[#475569] tabular-nums">
                      Showing {(safePage - 1) * PAGE_SIZE + 1}–
                      {Math.min(safePage * PAGE_SIZE, filteredHskEntries.length)} of{' '}
                      {filteredHskEntries.length.toLocaleString()} words
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={safePage <= 1}
                        onClick={() => {
                          setHskPage((p) => Math.max(1, p - 1));
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="rounded-lg inline-flex items-center gap-1 border border-[#0F172A] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9] disabled:opacity-40 cursor-pointer"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" /> Previous
                      </button>
                      <span className="font-mono text-xs tabular-nums">
                        {safePage} / {totalPages}
                      </span>
                      <button
                        type="button"
                        disabled={safePage >= totalPages}
                        onClick={() => {
                          setHskPage((p) => Math.min(totalPages, p + 1));
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="rounded-lg inline-flex items-center gap-1 border border-[#0F172A] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9] disabled:opacity-40 cursor-pointer"
                      >
                        Next <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      )}

      {/* ============================================================
          SUB-TAB 2: ALL 8 CHINESE TEXTBOOK COURSES (FULL MULTI-BOOK / MULTI-LESSON)
         ============================================================ */}
      {subTab === 'courses' && (
        <section className="bg-white">
          <div className="grid grid-cols-1 bg-white lg:grid-cols-12">
            {/* Left Series Rail (4 cols) */}
            <div className="divide-y divide-[#E2E8F0] border-b border-[#E2E8F0] lg:col-span-4 lg:border-r lg:border-b-0">
              {TEXTBOOK_SERIES.map((series) => {
                const active = series.id === activeCourse.id;
                return (
                  <button
                    key={series.id}
                    type="button"
                    onClick={() => {
                      onSelectCourseId(series.id);
                      setSelectedBookLabel('');
                      setSelectedLessonIndex(0);
                    }}
                    className={`flex w-full flex-col p-5 text-left transition-colors cursor-pointer ${
                      active ? 'bg-[#0F172A] text-white' : 'hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-wider ${
                          active ? 'text-[#F8FAFC]/70' : 'text-[#0F766E]'
                        }`}
                      >
                        {series.edition}
                      </span>
                      <span
                        className={`font-hanzi text-xs ${
                          active ? 'text-[#F8FAFC]/70' : 'text-[#64748B]'
                        }`}
                      >
                        {series.chineseTitle}
                      </span>
                    </div>
                    <div className="mt-1 font-editorial text-lg font-medium">{series.title}</div>
                    <div
                      className={`mt-1 font-mono text-[11px] ${
                        active ? 'text-[#F8FAFC]/70' : 'text-[#475569]'
                      }`}
                    >
                      {series.volumes}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Course Books & Complete Lessons (8 cols) */}
            <div className="p-6 sm:p-8 lg:col-span-8">
              <div className="border-b border-[#E2E8F0] pb-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono text-xs text-[#0F766E]">
                    {activeCourse.edition} · {activeCourse.volumes}
                  </span>
                  <span className="font-mono text-xs text-[#475569] tabular-nums">
                    {generatedLessons.length} structured lessons
                  </span>
                </div>
                <h2 className="mt-1 font-editorial text-3xl font-medium">
                  {activeCourse.title}{' '}
                  <span className="font-hanzi text-xl font-normal text-[#475569]">
                    {activeCourse.chineseTitle}
                  </span>
                </h2>
                <p className="mt-2 text-sm text-[#475569]">{activeCourse.description}</p>

                {/* Book / Volume Selector */}
                {courseBooks.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {courseBooks.map((book) => (
                      <button
                        key={book}
                        type="button"
                        onClick={() => {
                          setSelectedBookLabel(book);
                          setSelectedLessonIndex(0);
                        }}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                          effectiveBookLabel === book
                            ? 'border-[#0F172A] bg-[#0F172A] text-white'
                            : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#0F172A] hover:text-[#0F172A]'
                        }`}
                      >
                        {book}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {!fullVocab ? (
                <div className="flex items-center gap-2 py-8 text-sm text-[#475569]">
                  <Loader2 className="h-4 w-4 animate-spin text-[#0F766E]" /> Loading full textbook
                  lessons...
                </div>
              ) : (
                <>
                  {/* Lesson Selector Strip (Number + Authentic Chinese Title) */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {lessonsInBook.map((lesson, idx) => (
                      <button
                        key={lesson.id}
                        type="button"
                        title={lesson.title}
                        onClick={() => setSelectedLessonIndex(idx)}
                        className={`rounded-lg border px-2.5 py-1.5 text-xs cursor-pointer transition-colors ${
                          selectedLessonIndex === idx
                            ? 'border-[#0F766E] bg-[#0F766E] text-white'
                            : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0F172A]'
                        }`}
                      >
                        <span className="font-mono tabular-nums">L{idx + 1}</span>
                        {lesson.chineseTitle && (
                          <span
                            className={`ml-1.5 font-hanzi text-xs ${
                              selectedLessonIndex === idx ? 'text-white/90' : 'text-[#475569]'
                            }`}
                          >
                            {lesson.chineseTitle.length > 6
                              ? `${lesson.chineseTitle.slice(0, 6)}…`
                              : lesson.chineseTitle}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Active Lesson Word Table */}
                  {activeLesson && (
                    <div className="mt-6 border border-[#E2E8F0]">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4">
                        <div>
                          <div className="font-mono text-[11px] text-[#475569] tabular-nums">
                            {activeLesson.bookLabel} · {activeLesson.words.length} vocabulary items
                          </div>
                          <h3 className="mt-0.5 font-editorial text-lg font-medium text-[#0F172A]">
                            {activeLesson.chineseTitle ? (
                              <>
                                <span className="font-hanzi text-xl font-normal mr-2">
                                  {activeLesson.chineseTitle}
                                </span>
                                <span className="text-[#475569] font-normal">—</span>{' '}
                                {activeLesson.subtitle}
                              </>
                            ) : (
                              activeLesson.title
                            )}
                          </h3>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const chars = extractChineseChars(
                                activeLesson.words.map((w) => w.word).join(''),
                                true
                              );
                              onAddSavedChars(chars);
                            }}
                            className="border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                          >
                            Save Lesson
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onPracticeChars(activeLesson.words.map((w) => w.word).join(''))
                            }
                            className="bg-[#0F172A] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0F766E] cursor-pointer"
                          >
                            Drill Lesson
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onWorksheetChars(
                                extractChineseChars(
                                  activeLesson.words.map((w) => w.word).join(''),
                                  true
                                ).join('')
                              )
                            }
                            className="border border-[#0F172A] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer"
                          >
                            Print Sheet
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] sm:grid-cols-2 sm:divide-x">
                        {activeLesson.words.map((w, i) => {
                          const firstChar = extractChineseChars(w.word)[0] || w.word[0];
                          return (
                            <div
                              key={`${w.word}-${i}`}
                              className="flex items-center justify-between gap-3 p-4 hover:bg-[#F8FAFC]"
                            >
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-baseline gap-2">
                                  <button
                                    type="button"
                                    onClick={() => onOpenChar(firstChar)}
                                    className="font-hanzi text-2xl text-[#0F172A] hover:text-[#0F766E] cursor-pointer"
                                  >
                                    {w.word}
                                  </button>
                                  {w.traditional && w.traditional !== w.word && (
                                    <span className="font-hanzi text-xs text-[#64748B]">
                                      ({w.traditional})
                                    </span>
                                  )}
                                  <span className="font-mono text-xs text-[#0F766E]">
                                    {w.pinyin}
                                  </span>
                                </div>
                                <p className="mt-0.5 text-xs text-[#475569] line-clamp-2">
                                  {w.meaning}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => void speakMandarin(w.word)}
                                aria-label={`Pronounce ${w.word}`}
                                className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                              >
                                <Volume2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          SUB-TAB 3: COMPLETE CLASSIC TANG POETRY LIBRARY (16 POEMS)
         ============================================================ */}
      {subTab === 'poetry' && (
        <section className="bg-white">
          <div className="grid grid-cols-1 bg-white lg:grid-cols-12">
            {/* Left Poetry Index Rail (4 cols) */}
            <div className="border-b border-[#E2E8F0] lg:col-span-4 lg:border-r lg:border-b-0">
              <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#0F172A]">
                    Classic Anthology · {filteredPoems.length} Poems
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {[
                    { id: 'all', label: 'All Poets' },
                    { id: 'Li Bai', label: 'Li Bai' },
                    { id: 'Wang Wei', label: 'Wang Wei' },
                    { id: 'Du Mu', label: 'Du Mu' },
                    { id: 'Du Fu', label: 'Du Fu' },
                    { id: 'other', label: 'More' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setPoetFilter(f.id)}
                      className={`border px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                        poetFilter === f.id
                          ? 'border-[#0F172A] bg-[#0F172A] text-white'
                          : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#0F172A]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="max-h-[620px] divide-y divide-[#E2E8F0] overflow-y-auto">
                {filteredPoems.map((poem) => {
                  const active = poem.id === activePoem.id;
                  return (
                    <button
                      key={poem.id}
                      type="button"
                      onClick={() => setSelectedPoemId(poem.id)}
                      className={`flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors cursor-pointer ${
                        active ? 'bg-[#0F172A] text-white' : 'hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-hanzi text-xl">{poem.titleCn}</span>
                          <span
                            className={`text-xs font-medium ${
                              active ? 'text-[#F8FAFC]/85' : 'text-[#0F172A]'
                            }`}
                          >
                            {poem.titleEn}
                          </span>
                        </div>
                        <div
                          className={`mt-0.5 font-mono text-[11px] ${
                            active ? 'text-[#F8FAFC]/70' : 'text-[#475569]'
                          }`}
                        >
                          {poem.poet} ({poem.poetCn}) · {poem.dynasty}
                        </div>
                      </div>
                      <BookOpen
                        className={`h-4 w-4 shrink-0 ${
                          active ? 'text-[#0F766E]' : 'text-[#64748B]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Active Poem Editorial Study Sheet (8 cols) */}
            <div className="p-6 sm:p-10 lg:col-span-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 sm:flex-row sm:items-start">
                <div>
                  <div className="font-mono text-xs text-[#0F766E]">
                    {activePoem.dynasty} · {activePoem.form}
                  </div>
                  <h2 className="mt-1 flex flex-wrap items-baseline gap-3">
                    <span className="font-hanzi text-4xl font-normal text-[#0F172A]">
                      {activePoem.titleCn}
                    </span>
                    <span className="font-editorial text-2xl font-medium text-[#0F172A]">
                      {activePoem.titleEn}
                    </span>
                  </h2>
                  <p className="mt-1 font-mono text-xs text-[#475569]">
                    {activePoem.poet} · {activePoem.poetCn}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => void speakMandarin(activePoem.fullText, 0.78)}
                    className="rounded-lg inline-flex items-center gap-1.5 bg-[#0F766E] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#0F172A] cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5" /> Recite Full Poem
                  </button>
                  <button
                    type="button"
                    onClick={() => onPracticePassage(activePoem.fullText)}
                    className="rounded-lg inline-flex items-center gap-1.5 bg-[#0F172A] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#0F766E] cursor-pointer"
                  >
                    <PenLine className="h-3.5 w-3.5" /> Practice Writing
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onWorksheetChars(extractChineseChars(activePoem.fullText, true).join(''))
                    }
                    className="rounded-lg inline-flex items-center gap-1.5 border border-[#0F172A] bg-white px-3.5 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" /> Print Worksheet
                  </button>
                </div>
              </div>

              {/* Line-by-Line Interactive Ruby Pinyin & Stroke Lookup */}
              <div className="mt-6 divide-y divide-[#E2E8F0] border border-[#E2E8F0]">
                {activePoem.lines.map((line, idx) => {
                  const tokens = convertToPinyinTokens(line.cn);
                  return (
                    <div
                      key={idx}
                      className="flex flex-col justify-between gap-4 bg-[#F8FAFC] p-5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex flex-wrap items-end gap-1.5">
                          {tokens.map((tok, tIdx) =>
                            tok.isChinese ? (
                              <button
                                key={tIdx}
                                type="button"
                                onClick={() => onOpenChar(tok.char)}
                                title={`Inspect stroke order for ${tok.char}`}
                                className="flex flex-col items-center border border-transparent px-1.5 py-1 hover:border-[#0F172A] hover:bg-white cursor-pointer"
                              >
                                <span className="font-mono text-[11px] text-[#0F766E]">
                                  {tok.pinyin}
                                </span>
                                <span className="font-hanzi text-3xl text-[#0F172A]">
                                  {tok.char}
                                </span>
                              </button>
                            ) : (
                              <span
                                key={tIdx}
                                className="pb-1 font-hanzi text-2xl text-[#64748B]"
                              >
                                {tok.char}
                              </span>
                            )
                          )}
                        </div>
                        <p className="mt-2 font-editorial text-sm italic text-[#475569]">
                          {line.en}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => void speakMandarin(line.cn, 0.78)}
                        aria-label={`Recite line ${idx + 1}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#475569]">
                  Calligraphy &amp; Study Note
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#0F172A]">{activePoem.note}</p>
                <p className="mt-2 text-xs text-[#475569]">
                  Click any character above to open its animated stroke order sheet, or launch
                  Practice Writing to write all{' '}
                  {extractChineseChars(activePoem.fullText).length} characters in sequence.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          SUB-TAB 4: MY VOCABULARY VAULT (PERSISTENT LOCALSTORAGE)
         ============================================================ */}
      {subTab === 'vault' && (
        <section className="bg-white">
          <div className="bg-white p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 md:flex-row md:items-center">
              <div>
                <h2 className="font-editorial text-2xl font-medium">My Saved Vocabulary Vault</h2>
                <p className="mt-1 text-xs text-[#475569]">
                  Saved automatically in your browser across sessions. Drill, export to CSV, or
                  generate a watermark-free practice sheet anytime.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={savedChars.length === 0}
                  onClick={() => onPracticeChars(savedChars.join(''))}
                  className="rounded-lg inline-flex items-center gap-1.5 bg-[#0F172A] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#0F766E] disabled:opacity-40 cursor-pointer"
                >
                  <PenLine className="h-3.5 w-3.5" /> Drill Vault ({savedChars.length})
                </button>
                <button
                  type="button"
                  disabled={savedChars.length === 0}
                  onClick={() => onWorksheetChars(savedChars.join(''))}
                  className="rounded-lg inline-flex items-center gap-1.5 border border-[#0F172A] bg-white px-3.5 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9] disabled:opacity-40 cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" /> Print Vault Sheet
                </button>
                <button
                  type="button"
                  disabled={savedChars.length === 0}
                  onClick={handleExportCsv}
                  className="rounded-lg inline-flex items-center gap-1.5 border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-medium text-[#0F172A] hover:border-[#0F172A] disabled:opacity-40 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" /> Export CSV
                </button>
              </div>
            </div>

            {/* Quick-Add Chinese Characters */}
            <form onSubmit={handleAddToVault} className="mt-6 flex max-w-lg border border-[#0F172A]">
              <input
                type="text"
                value={vaultAddInput}
                onChange={(e) => setVaultAddInput(e.target.value)}
                placeholder="Paste any Chinese characters to save (e.g. 龙凤墨韵)..."
                className="flex-1 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#0F172A] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#0F766E] cursor-pointer"
              >
                Add to Vault
              </button>
            </form>

            {savedEntries.length === 0 ? (
              <div className="mt-6 border border-[#E2E8F0] bg-[#F8FAFC] p-8 text-center text-sm text-[#475569]">
                Your vocabulary vault is empty. Bookmark characters from the Dictionary, HSK Lists,
                or paste characters above.
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 border-t border-l border-[#E2E8F0] sm:grid-cols-2 lg:grid-cols-3">
                {savedEntries.map((item) => (
                  <div
                    key={item.char}
                    className="flex items-center justify-between border-r border-b border-[#E2E8F0] bg-[#F8FAFC] p-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <button
                        type="button"
                        onClick={() => onOpenChar(item.char)}
                        className="font-hanzi text-3xl text-[#0F172A] hover:text-[#0F766E] cursor-pointer shrink-0"
                      >
                        {item.char}
                      </button>
                      <div className="min-w-0">
                        <div className="font-mono text-xs text-[#0F766E]">{item.pinyin}</div>
                        <div className="truncate text-xs text-[#475569]">{item.meaning}</div>
                      </div>
                    </div>

                    <div className="ml-2 flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => void speakMandarin(item.char)}
                        aria-label={`Pronounce ${item.char}`}
                        className="flex h-8 w-8 items-center justify-center border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleSave(item.char)}
                        aria-label={`Remove ${item.char} from vault`}
                        className="flex h-8 w-8 items-center justify-center border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
