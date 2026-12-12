import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Eye,
  EyeOff,
  HelpCircle,
  Loader2,
  Play,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { HANZI_CATALOG, STUDY_PASSAGES } from '../data/hanziCatalog';
import { CLASSIC_POEMS } from '../data/poetryAndPinyin';
import {
  getLoadedHanziDict,
  getLoadedHskVocab,
  loadFullHanziDict,
  loadFullHskVocab,
  subscribeDictReady,
  type FullHanziDict,
  type HskVocabEntry,
} from '../utils/datasetLoader';
import {
  buildStickerMatchDeck,
  calculateNextSrsReview,
  extractChineseChars,
  resolveHanziEntry,
  type SrsRating,
  type SrsRecord,
} from '../utils/hanziLogic';
import {
  getSpeechState,
  setPreferredVoice,
  speakMandarin,
  subscribeSpeechState,
  type MandarinVoice,
  type SpeechState,
} from '../utils/speech';
import { HanziCanvas, type GridStyle, type HanziCanvasHandle } from './HanziCanvas';
import { SpeakingToneTrainerPanel } from './SpeakingToneTrainerPanel';

export type PracticeSubTab =
  | 'drill'
  | 'sentence'
  | 'flashcards'
  | 'dictation'
  | 'speaking'
  | 'match';

interface PracticeViewProps {
  subTab: PracticeSubTab;
  onSubTabChange: (tab: PracticeSubTab) => void;
  practiceQueue: string;
  onPracticeQueueChange: (chars: string) => void;
  passageText?: string;
  savedChars: string[];
  srsMap: Record<string, SrsRecord>;
  onUpdateSrs: (record: SrsRecord) => void;
  onOpenChar: (char: string) => void;
}

export function PracticeView({
  subTab,
  onSubTabChange,
  practiceQueue,
  onPracticeQueueChange,
  passageText,
  savedChars,
  srsMap,
  onUpdateSrs,
  onOpenChar,
}: PracticeViewProps) {
  // ---- Writing Drill State ----
  const [drillIndex, setDrillIndex] = useState(0);
  const [drillRecallMode, setDrillRecallMode] = useState(false);
  const [gridStyle, setGridStyle] = useState<GridStyle>('mizige');
  const [drillMistakes, setDrillMistakes] = useState(0);
  const [drillCompleted, setDrillCompleted] = useState<string[]>([]);
  const [drillStatusMsg, setDrillStatusMsg] = useState('Trace stroke 1 along the guide.');
  const [drillNonce, setDrillNonce] = useState(0);
  const drillCanvasRef = useRef<HanziCanvasHandle>(null);

  // ---- Sentence & Passage Mode (Pro Unlocked) ----
  const [selectedPassageId, setSelectedPassageId] = useState(STUDY_PASSAGES[0].id);
  const [customPassageText, setCustomPassageText] = useState(STUDY_PASSAGES[0].text);
  const [passageIndex, setPassageIndex] = useState(0);
  const [passageDoneIndices, setPassageDoneIndices] = useState<number[]>([]);
  const [passageOutline, setPassageOutline] = useState(true);
  const passageCanvasRef = useRef<HanziCanvasHandle>(null);

  // ---- SRS Flashcards State ----
  const [deckSource, setDeckSource] = useState<'hsk1' | 'hsk2' | 'saved' | 'all'>('hsk1');
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [sessionReviewed, setSessionReviewed] = useState(0);

  // ---- Audio Dictation State ----
  const [dictIndex, setDictIndex] = useState(0);
  const [speechState, setSpeechState] = useState<SpeechState>(getSpeechState);

  useEffect(() => subscribeSpeechState(setSpeechState), []);
  // ---- Full datasets for expansive Flashcards, Dictation & Sticker Match ----
  const [fullDict, setFullDict] = useState<FullHanziDict | null>(getLoadedHanziDict);
  const [fullVocab, setFullVocab] = useState<HskVocabEntry[] | null>(getLoadedHskVocab);

  useEffect(() => {
    const unsub = subscribeDictReady(() => setFullDict(getLoadedHanziDict()));
    if (!getLoadedHanziDict()) void loadFullHanziDict().then(setFullDict).catch(() => {});
    if (!getLoadedHskVocab()) void loadFullHskVocab().then(setFullVocab).catch(() => {});
    return unsub;
  }, []);

  useEffect(() => {
    if (passageText && passageText.trim()) {
      setCustomPassageText(passageText);
      setPassageIndex(0);
      setPassageDoneIndices([]);
    }
  }, [passageText]);

  // ---- Hanzi Sticker Match State ----
  const [matchSource, setMatchSource] = useState<'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'saved'>('hsk1');
  const [matchPairCount, setMatchPairCount] = useState<6 | 8 | 12>(6);
  const [matchSeed, setMatchSeed] = useState<number>(101);
  const [selectedTileIds, setSelectedTileIds] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [mismatchIds, setMismatchIds] = useState<string[]>([]);
  const [matchMoves, setMatchMoves] = useState<number>(0);
  const [matchElapsedSec, setMatchElapsedSec] = useState<number>(0);
  const [matchRunning, setMatchRunning] = useState<boolean>(false);

  const [dictRevealed, setDictRevealed] = useState(false);
  const [dictCompleted, setDictCompleted] = useState(0);
  const [dictMistakes, setDictMistakes] = useState(0);
  const [dictNonce, setDictNonce] = useState(0);
  const dictCanvasRef = useRef<HanziCanvasHandle>(null);

  // Derived Drill List
  const drillChars = useMemo(() => {
    const list = extractChineseChars(practiceQueue);
    return list.length > 0 ? list : ['永', '汉', '清', '国', '爱', '学'];
  }, [practiceQueue]);

  const safeDrillIndex = Math.min(drillIndex, drillChars.length - 1);
  const activeDrillChar = drillChars[safeDrillIndex];
  const activeDrillEntry = resolveHanziEntry(activeDrillChar, HANZI_CATALOG, fullDict);

  // Derived Passage Chars
  const passageChars = useMemo(() => {
    const list = extractChineseChars(customPassageText).slice(0, 1000);
    return list.length > 0 ? list : extractChineseChars(STUDY_PASSAGES[0].text);
  }, [customPassageText]);

  const safePassageIndex = Math.min(passageIndex, passageChars.length - 1);
  const activePassageChar = passageChars[safePassageIndex];
  const activePassageEntry = resolveHanziEntry(activePassageChar, HANZI_CATALOG, fullDict);
  const activePresetPassage = STUDY_PASSAGES.find((p) => p.id === selectedPassageId);

  // Derived Flashcard Deck (uses full HSK dataset when loaded so decks don't abruptly end)
  const flashcardDeck = useMemo(() => {
    if (deckSource === 'saved' && savedChars.length > 0) {
      return savedChars
        .map((c) => resolveHanziEntry(c, HANZI_CATALOG, fullDict))
        .filter((e): e is NonNullable<typeof e> => Boolean(e));
    }
    if (fullVocab && fullDict) {
      const targetLv = deckSource === 'hsk1' ? 1 : deckSource === 'hsk2' ? 2 : 0;
      const singleChars = fullVocab
        .filter((v) => v.simplified.length === 1 && (targetLv === 0 || v.hsk3 === targetLv))
        .slice(0, targetLv === 0 ? 400 : 250);
      if (singleChars.length > 0) {
        return singleChars
          .map((v) => resolveHanziEntry(v.simplified, HANZI_CATALOG, fullDict))
          .filter((e): e is NonNullable<typeof e> => Boolean(e));
      }
    }
    if (deckSource === 'hsk1') return HANZI_CATALOG.filter((e) => e.hsk3 === 1);
    if (deckSource === 'hsk2') return HANZI_CATALOG.filter((e) => e.hsk3 === 2);
    return HANZI_CATALOG;
  }, [deckSource, savedChars, fullVocab, fullDict]);

  const safeCardIndex = flashcardDeck.length > 0 ? cardIndex % flashcardDeck.length : 0;
  const currentCard = flashcardDeck[safeCardIndex] || HANZI_CATALOG[0];
  const currentSrs: SrsRecord = srsMap[currentCard.char] || {
    char: currentCard.char,
    intervalDays: 0,
    ease: 2.5,
    repetitions: 0,
    nextReviewAt: 0,
  };

  // Derived Dictation List (full HSK 1-2 single characters when loaded)
  const dictationDeck = useMemo(() => {
    if (fullVocab && fullDict) {
      const chars = fullVocab
        .filter((v) => v.simplified.length === 1 && (v.hsk3 === 1 || v.hsk3 === 2))
        .slice(0, 180)
        .map((v) => resolveHanziEntry(v.simplified, HANZI_CATALOG, fullDict))
        .filter((e): e is NonNullable<typeof e> => Boolean(e));
      if (chars.length > 0) return chars;
    }
    return HANZI_CATALOG.filter((e) => e.hsk3 === 1).slice(0, 20);
  }, [fullVocab, fullDict]);
  const activeDictEntry = dictationDeck[dictIndex % dictationDeck.length];

  // Derived Sticker Match Pool & Cards
  const stickerMatchCards = useMemo(() => {
    let pool: { char: string; pinyin: string; meaning: string }[] = [];
    if (matchSource === 'saved' && savedChars.length >= 4) {
      pool = savedChars
        .map((c) => resolveHanziEntry(c, HANZI_CATALOG, fullDict))
        .filter((e): e is NonNullable<typeof e> => Boolean(e))
        .map((e) => ({ char: e.char, pinyin: e.pinyin, meaning: e.meaning }));
    } else if (fullVocab) {
      const lv =
        matchSource === 'hsk1'
          ? 1
          : matchSource === 'hsk2'
            ? 2
            : matchSource === 'hsk3'
              ? 3
              : 4;
      pool = fullVocab
        .filter((v) => v.simplified.length === 1 && v.hsk3 === lv && v.meaning)
        .slice(0, 140)
        .map((v) => {
          const resolved = resolveHanziEntry(v.simplified, HANZI_CATALOG, fullDict);
          return {
            char: v.simplified,
            pinyin: resolved?.pinyin || v.pinyin,
            meaning: resolved?.meaning || v.meaning,
          };
        });
    }
    if (pool.length < 6) {
      pool = HANZI_CATALOG.map((e) => ({ char: e.char, pinyin: e.pinyin, meaning: e.meaning }));
    }
    return buildStickerMatchDeck(pool, matchPairCount, matchSeed);
  }, [matchSource, matchPairCount, matchSeed, savedChars, fullVocab, fullDict]);

  const matchComplete =
    stickerMatchCards.length > 0 && matchedPairIds.length === stickerMatchCards.length / 2;

  useEffect(() => {
    if (subTab !== 'match' || !matchRunning || matchComplete) return;
    const id = window.setInterval(() => setMatchElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [subTab, matchRunning, matchComplete]);

  const resetStickerMatch = (nextSeed?: number) => {
    setMatchSeed(nextSeed ?? Date.now());
    setSelectedTileIds([]);
    setMatchedPairIds([]);
    setMismatchIds([]);
    setMatchMoves(0);
    setMatchElapsedSec(0);
    setMatchRunning(false);
  };

  const handleTileClick = (tileId: string) => {
    const tile = stickerMatchCards.find((c) => c.id === tileId);
    if (!tile) return;
    if (matchedPairIds.includes(tile.pairId) || selectedTileIds.includes(tileId)) return;
    if (mismatchIds.length > 0) return;

    if (!matchRunning) setMatchRunning(true);

    if (selectedTileIds.length === 0) {
      setSelectedTileIds([tileId]);
      if (tile.kind === 'hanzi') void speakMandarin(tile.char, 0.9);
      return;
    }

    const firstId = selectedTileIds[0];
    const firstTile = stickerMatchCards.find((c) => c.id === firstId);
    if (!firstTile) return;

    setMatchMoves((m) => m + 1);

    if (firstTile.pairId === tile.pairId && firstTile.kind !== tile.kind) {
      setMatchedPairIds((prev) => [...prev, tile.pairId]);
      setSelectedTileIds([]);
      void speakMandarin(tile.char, 0.9);
    } else {
      setSelectedTileIds([firstId, tileId]);
      setMismatchIds([firstId, tileId]);
      window.setTimeout(() => {
        setSelectedTileIds([]);
        setMismatchIds([]);
      }, 650);
    }
  };

  const handleRateFlashcard = (rating: SrsRating) => {
    const updated = calculateNextSrsReview(currentSrs, rating);
    onUpdateSrs(updated);
    setSessionReviewed((n) => n + 1);
    setCardFlipped(false);
    setCardIndex((idx) => (idx + 1) % Math.max(1, flashcardDeck.length));
  };

  return (
    <div className="bg-white text-[#101418]">
      {/* Workspace Header */}
      <section className="border-b border-[#DCE0DD] bg-white px-6 py-7 sm:px-8">
        <h1 className="font-editorial text-[28px] font-bold text-[#101418] sm:text-3xl">
          Interactive practice and active recall
        </h1>
        <p className="mt-1.5 text-sm text-[#4B5563]">
          Writing drills · Passage tracing · SM-2 flashcards · Audio dictation · Speaking and tones
        </p>
      </section>

      {/* Architectural Sub-Tab Bar */}
      <div
        role="tablist"
        aria-label="Practice modes"
        className="flex items-center gap-1 overflow-x-auto border-b border-[#DCE0DD] bg-[#F4F5F4] px-6 sm:px-8"
      >
        {(
          [
            { id: 'drill', label: 'Writing drill' },
            { id: 'sentence', label: 'Sentence & passage' },
            { id: 'flashcards', label: 'SRS flashcards' },
            { id: 'dictation', label: 'Audio dictation' },
            { id: 'speaking', label: 'Speaking & tones' },
            { id: 'match', label: 'Sticker match' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={subTab === tab.id}
            onClick={() => onSubTabChange(tab.id)}
            className={`relative px-4 py-3 text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
              subTab === tab.id
                ? 'font-semibold text-[#101418] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:bg-[#B83227]'
                : 'text-[#4B5563] hover:text-[#101418]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ============================================================
          TAB 1: INTERACTIVE WRITING DRILL
         ============================================================ */}
      {subTab === 'drill' && (
        <section className="bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-[#E2E8F0]">
            {/* Left Stage (7 cols) */}
            <div className="drafting-surface flex flex-col items-center justify-between p-6 sm:p-10 lg:col-span-7">
              {/* Top Info Bar */}
              <div className="flex w-full items-center justify-between border-b border-[#E2E8F0] pb-4">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-lg text-[#B83227]">
                      {activeDrillEntry?.pinyin}
                    </span>
                    <span className="text-sm text-[#101418]">{activeDrillEntry?.meaning}</span>
                  </div>
                  <div className="mt-1 font-mono text-xs text-[#475569] tabular-nums">
                    Character {safeDrillIndex + 1} of {drillChars.length} · Mistakes: {drillMistakes} · Completed: {drillCompleted.length}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => speakMandarin(activeDrillChar)}
                  aria-label={`Pronounce ${activeDrillChar}`}
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#E2E8F0] hover:border-[#101418] cursor-pointer"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>

              {/* Interactive Quiz Canvas */}
              <div className="my-8 flex flex-col items-center">
                <HanziCanvas
                  key={`drill-${activeDrillChar}-${drillRecallMode}-${drillNonce}`}
                  ref={drillCanvasRef}
                  char={activeDrillChar}
                  size={300}
                  mode="quiz"
                  gridStyle={gridStyle}
                  showOutline={!drillRecallMode}
                  highlightRadical
                  testId="practice-writing-canvas"
                  onStrokeComplete={({ strokeNum, totalMistakes }) => {
                    setDrillMistakes(totalMistakes);
                    setDrillStatusMsg(`Stroke ${strokeNum} accurate — continue to next stroke.`);
                  }}
                  onQuizComplete={({ totalMistakes }) => {
                    setDrillMistakes(totalMistakes);
                    setDrillStatusMsg(
                      `Completed “${activeDrillChar}” with ${totalMistakes} mistake(s).`
                    );
                    setDrillCompleted((prev) =>
                      prev.includes(activeDrillChar) ? prev : [...prev, activeDrillChar]
                    );
                  }}
                />
                <p
                  aria-live="polite"
                  className="mt-4 text-xs font-medium text-[#475569]"
                >
                  {drillStatusMsg}
                </p>
              </div>

              {/* Canvas Action Bar */}
              <div className="flex w-full flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-4">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => drillCanvasRef.current?.animate()}
                    className="rounded-lg inline-flex items-center gap-1.5 border border-[#E2E8F0] bg-[#F4F5F4] px-3 py-2 text-xs font-medium text-[#101418] hover:border-[#101418] cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" /> Demo
                  </button>
                  <button
                    type="button"
                    onClick={() => drillCanvasRef.current?.showHint()}
                    className="rounded-lg inline-flex items-center gap-1.5 border border-[#E2E8F0] bg-[#F4F5F4] px-3 py-2 text-xs font-medium text-[#101418] hover:border-[#101418] cursor-pointer"
                  >
                    <HelpCircle className="h-3.5 w-3.5" /> Hint
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDrillMistakes(0);
                      setDrillNonce((n) => n + 1);
                      setDrillStatusMsg('Canvas reset. Begin with stroke 1.');
                    }}
                    className="rounded-lg inline-flex items-center gap-1.5 border border-[#E2E8F0] bg-[#F4F5F4] px-3 py-2 text-xs font-medium text-[#101418] hover:border-[#101418] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Retry
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={safeDrillIndex === 0}
                    onClick={() => {
                      setDrillIndex((i) => Math.max(0, i - 1));
                      setDrillMistakes(0);
                      setDrillStatusMsg('Trace stroke 1 along the guide.');
                    }}
                    className="border border-[#E2E8F0] px-3 py-2 text-xs font-medium text-[#101418] disabled:opacity-40 hover:border-[#101418] cursor-pointer"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDrillIndex((i) => (i + 1) % drillChars.length);
                      setDrillMistakes(0);
                      setDrillStatusMsg('Trace stroke 1 along the guide.');
                    }}
                    className="bg-[#101418] px-4 py-2 text-xs font-medium text-white hover:bg-[#B83227] cursor-pointer"
                  >
                    Next Character
                  </button>
                </div>
              </div>
            </div>

            {/* Right Control & Deck Sidebar (5 cols) */}
            <div className="flex flex-col justify-between border-t border-[#E2E8F0] p-6 sm:p-8 lg:col-span-5 lg:border-t-0">
              <div className="space-y-6">
                {/* Mode & Grid Controls */}
                <div>
                  <h2 className="text-xs font-semibold text-[#101418]">Session Configuration</h2>
                  <div className="mt-3 grid grid-cols-2 border border-[#E2E8F0]">
                    <button
                      type="button"
                      onClick={() => setDrillRecallMode(false)}
                      className={`rounded-lg px-3 py-2.5 text-xs font-medium cursor-pointer ${
                        !drillRecallMode
                          ? 'bg-[#101418] text-white'
                          : 'bg-[#F4F5F4] text-[#475569] hover:text-[#101418]'
                      }`}
                    >
                      Guided Tracing
                    </button>
                    <button
                      type="button"
                      onClick={() => setDrillRecallMode(true)}
                      className={`rounded-lg px-3 py-2.5 text-xs font-medium cursor-pointer ${
                        drillRecallMode
                          ? 'bg-[#B83227] text-white'
                          : 'bg-[#F4F5F4] text-[#475569] hover:text-[#101418]'
                      }`}
                    >
                      Blind Recall
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-[#475569]">Grid Style</span>
                    <div className="flex border border-[#E2E8F0]">
                      {(
                        [
                          { id: 'mizige', label: 'Mi Zi' },
                          { id: 'tianzige', label: 'Tian Zi' },
                          { id: 'huigongge', label: 'Hui Gong' },
                          { id: 'blank', label: 'Blank' },
                        ] as const
                      ).map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setGridStyle(g.id)}
                          className={`rounded-lg px-2.5 py-1.5 text-[11px] font-medium cursor-pointer ${
                            gridStyle === g.id
                              ? 'bg-[#101418] text-white'
                              : 'bg-white text-[#475569] hover:text-[#101418]'
                          }`}
                        >
                          {g.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Custom Character Queue Input */}
                <div className="border-t border-[#E2E8F0] pt-5">
                  <label htmlFor="custom-drill-input" className="text-xs font-semibold text-[#101418]">
                    Custom Practice Characters (Unlimited)
                  </label>
                  <input
                    id="custom-drill-input"
                    type="text"
                    value={practiceQueue}
                    onChange={(e) => {
                      onPracticeQueueChange(e.target.value);
                      setDrillIndex(0);
                    }}
                    placeholder="Paste any Chinese characters..."
                    className="mt-2 w-full border border-[#E2E8F0] bg-[#F4F5F4] px-3 py-2 font-hanzi text-base text-[#101418] focus:border-[#101418] focus:outline-none"
                  />
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        onPracticeQueueChange('二川十人月国小犬');
                        setDrillIndex(0);
                      }}
                      className="border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] text-[#475569] hover:border-[#101418] hover:text-[#101418] cursor-pointer"
                    >
                      8 Stroke Rules
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onPracticeQueueChange('你好我学习汉字中国朋友');
                        setDrillIndex(0);
                      }}
                      className="border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] text-[#475569] hover:border-[#101418] hover:text-[#101418] cursor-pointer"
                    >
                      HSK 1 Core
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onPracticeQueueChange('清请情晴精静');
                        setDrillIndex(0);
                      }}
                      className="border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] text-[#475569] hover:border-[#101418] hover:text-[#101418] cursor-pointer"
                    >
                      青 Family
                    </button>
                    {savedChars.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          onPracticeQueueChange(savedChars.join(''));
                          setDrillIndex(0);
                        }}
                        className="border border-[#B83227] bg-white px-2.5 py-1 text-[11px] text-[#B83227] hover:bg-[#B83227] hover:text-white cursor-pointer"
                      >
                        My Vocabulary ({savedChars.length})
                      </button>
                    )}
                  </div>
                </div>

                {/* Active Queue Tile Matrix */}
                <div className="border-t border-[#E2E8F0] pt-5">
                  <div className="flex items-center justify-between text-xs text-[#475569]">
                    <span className="font-semibold text-[#101418]">Drill Queue</span>
                    <span className="font-mono tabular-nums">{drillChars.length} chars</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {drillChars.map((ch, idx) => {
                      const active = idx === safeDrillIndex;
                      const done = drillCompleted.includes(ch);
                      return (
                        <button
                          key={`${ch}-${idx}`}
                          type="button"
                          onClick={() => {
                            setDrillIndex(idx);
                            setDrillMistakes(0);
                          }}
                          className={`relative flex h-10 w-10 items-center justify-center border font-hanzi text-lg cursor-pointer transition-colors ${
                            active
                              ? 'border-[#B83227] bg-[#B83227] text-white'
                              : done
                                ? 'border-[#1F5E4B] bg-[#1F5E4B]/10 text-[#1F5E4B]'
                                : 'border-[#E2E8F0] bg-[#F4F5F4] text-[#101418] hover:border-[#101418]'
                          }`}
                        >
                          {ch}
                          {done && !active && (
                            <Check className="absolute right-0.5 bottom-0.5 h-2.5 w-2.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#E2E8F0] pt-4 text-xs text-[#475569]">
                <button
                  type="button"
                  onClick={() => onOpenChar(activeDrillChar)}
                  className="font-medium text-[#101418] underline underline-offset-4 hover:text-[#B83227] cursor-pointer"
                >
                  Open full stroke breakdown for “{activeDrillChar}” in Dictionary →
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          TAB 2: SENTENCE & PASSAGE MODE (PRO UNLOCKED FREE)
         ============================================================ */}
      {subTab === 'sentence' && (
        <section className="bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-[#E2E8F0]">
            {/* Left Passage Selector & Text Matrix (7 cols) */}
            <div className="p-6 sm:p-10 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                <div>
                  <h2 className="font-editorial text-2xl font-medium">
                    Sentence &amp; Passage Writing Mode
                  </h2>
                  <p className="mt-1 text-xs text-[#475569]">
                    Practice full Tang poems, textbook sentences, or paste any Chinese passage up to 1,000 characters.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speakMandarin(customPassageText, 0.85)}
                  className="rounded-lg inline-flex items-center gap-1.5 border border-[#101418] bg-white px-3 py-1.5 text-xs font-medium text-[#101418] hover:bg-[#101418] hover:text-white cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Listen Passage
                </button>
              </div>

              {/* Preset Passages Strip */}
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {STUDY_PASSAGES.map((p) => {
                  const selected = p.id === selectedPassageId && customPassageText === p.text;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setSelectedPassageId(p.id);
                        setCustomPassageText(p.text);
                        setPassageIndex(0);
                        setPassageDoneIndices([]);
                      }}
                      className={`border p-3 text-left cursor-pointer transition-colors ${
                        selected
                          ? 'border-[#101418] bg-[#101418] text-white'
                          : 'border-[#E2E8F0] bg-[#F4F5F4] text-[#101418] hover:border-[#101418]'
                      }`}
                    >
                      <div className="text-xs font-semibold">{p.title}</div>
                      <div
                        className={`mt-0.5 font-mono text-[11px] ${
                          selected ? 'text-white/75' : 'text-[#475569]'
                        }`}
                      >
                        {p.author} · {p.level}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Custom Passage Textarea */}
              <div className="mt-5">
                <label htmlFor="passage-textarea" className="text-xs font-semibold text-[#101418]">
                  Or Paste Your Own Chinese Sentence / Essay
                </label>
                <textarea
                  id="passage-textarea"
                  rows={2}
                  value={customPassageText}
                  onChange={(e) => {
                    setCustomPassageText(e.target.value);
                    setPassageIndex(0);
                    setPassageDoneIndices([]);
                  }}
                  placeholder="Paste any Chinese sentences here (up to 1,000 characters)..."
                  className="mt-2 w-full border border-[#E2E8F0] bg-[#F4F5F4] p-3 font-hanzi text-base text-[#101418] focus:border-[#101418] focus:outline-none"
                />
              </div>

              {/* Interactive Character Sequence Grid */}
              <div className="mt-6 border-t border-[#E2E8F0] pt-5">
                <div className="flex items-center justify-between text-xs text-[#475569]">
                  <span>
                    Passage Sequence ({passageDoneIndices.length}/{passageChars.length} written)
                  </span>
                  <span className="font-mono tabular-nums">
                    Active #{safePassageIndex + 1}
                  </span>
                </div>
                <div
                  data-testid="passage-char-grid"
                  className="mt-3 flex flex-wrap gap-1.5"
                >
                  {passageChars.map((ch, idx) => {
                    const active = idx === safePassageIndex;
                    const done = passageDoneIndices.includes(idx);
                    return (
                      <button
                        key={`${ch}-${idx}`}
                        type="button"
                        onClick={() => setPassageIndex(idx)}
                        className={`flex h-11 w-11 items-center justify-center border font-hanzi text-xl cursor-pointer transition-colors ${
                          active
                            ? 'border-[#B83227] bg-[#B83227] text-white'
                            : done
                              ? 'border-[#1F5E4B] bg-[#1F5E4B]/10 text-[#1F5E4B]'
                              : 'border-[#E2E8F0] bg-white text-[#101418] hover:border-[#101418]'
                        }`}
                      >
                        {ch}
                      </button>
                    );
                  })}
                </div>

                {activePresetPassage && customPassageText === activePresetPassage.text && (
                  <p className="mt-4 border-t border-[#E2E8F0] pt-3 text-xs italic leading-relaxed text-[#475569]">
                    “{activePresetPassage.translation}”
                  </p>
                )}
              </div>
            </div>

            {/* Right Active Passage Writing Stage (5 cols) */}
            <div className="rounded-xl drafting-surface flex flex-col items-center justify-between border-t border-[#E2E8F0] p-6 sm:p-10 lg:col-span-5 lg:border-t-0">
              <div className="flex w-full items-center justify-between border-b border-[#E2E8F0] pb-4">
                <div>
                  <div className="font-mono text-base text-[#B83227]">
                    {activePassageEntry?.pinyin}
                  </div>
                  <div className="text-xs text-[#475569]">{activePassageEntry?.meaning}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setPassageOutline((v) => !v)}
                  className="rounded-lg inline-flex items-center gap-1.5 border border-[#E2E8F0] px-3 py-1.5 text-xs text-[#101418] hover:border-[#101418] cursor-pointer"
                >
                  {passageOutline ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  {passageOutline ? 'Outline On' : 'Recall Mode'}
                </button>
              </div>

              <div className="my-6">
                <HanziCanvas
                  key={`passage-${safePassageIndex}-${activePassageChar}-${passageOutline}`}
                  ref={passageCanvasRef}
                  char={activePassageChar}
                  size={270}
                  mode="quiz"
                  gridStyle="mizige"
                  showOutline={passageOutline}
                  highlightRadical
                  onQuizComplete={() => {
                    setPassageDoneIndices((prev) =>
                      prev.includes(safePassageIndex) ? prev : [...prev, safePassageIndex]
                    );
                    if (safePassageIndex + 1 < passageChars.length) {
                      setTimeout(() => setPassageIndex((i) => i + 1), 650);
                    }
                  }}
                />
              </div>

              <div className="flex w-full items-center justify-between border-t border-[#E2E8F0] pt-4">
                <button
                  type="button"
                  onClick={() => passageCanvasRef.current?.animate()}
                  className="rounded-lg inline-flex items-center gap-1.5 border border-[#E2E8F0] px-3 py-2 text-xs font-medium text-[#101418] hover:border-[#101418] cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5" /> Demo Stroke
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={safePassageIndex === 0}
                    onClick={() => setPassageIndex((i) => Math.max(0, i - 1))}
                    className="border border-[#E2E8F0] px-3 py-2 text-xs font-medium disabled:opacity-40 cursor-pointer"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setPassageIndex((i) => (i + 1) % passageChars.length)}
                    className="bg-[#101418] px-4 py-2 text-xs font-medium text-white hover:bg-[#B83227] cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          TAB 3: SRS FLASHCARD REVIEW (SPACED REPETITION)
         ============================================================ */}
      {subTab === 'flashcards' && (
        <section className="bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-[#E2E8F0]">
            {/* Left Deck Selector & Session Stats (4 cols) */}
            <div className="p-6 sm:p-10 lg:col-span-4">
              <h2 className="font-editorial text-2xl font-medium">SRS Review Deck</h2>
              <p className="mt-1 text-xs text-[#475569]">
                SM-2 spaced repetition intervals persist automatically in your browser.
              </p>

              <div className="mt-5 space-y-2">
                {(
                  [
                    { id: 'hsk1', label: 'HSK 3.0 Level 1 Core' },
                    { id: 'hsk2', label: 'HSK 3.0 Level 2 Core' },
                    { id: 'all', label: 'Full Curated Atlas' },
                    { id: 'saved', label: `My Saved Vocabulary (${savedChars.length})` },
                  ] as const
                ).map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    disabled={d.id === 'saved' && savedChars.length === 0}
                    onClick={() => {
                      setDeckSource(d.id);
                      setCardIndex(0);
                      setCardFlipped(false);
                    }}
                    className={`flex w-full items-center justify-between border px-4 py-3 text-left text-xs font-medium cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 ${
                      deckSource === d.id
                        ? 'border-[#101418] bg-[#101418] text-white'
                        : 'border-[#E2E8F0] bg-[#F4F5F4] text-[#101418] hover:border-[#101418]'
                    }`}
                  >
                    <span>{d.label}</span>
                    {deckSource === d.id && <span className="font-mono text-[10px]">Active</span>}
                  </button>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-2 divide-x divide-[#E2E8F0] border border-[#E2E8F0] bg-[#F4F5F4]">
                <div className="p-4">
                  <div
                    data-testid="srs-reviewed-count"
                    className="font-mono text-2xl font-medium text-[#101418] tabular-nums"
                  >
                    {sessionReviewed}
                  </div>
                  <div className="mt-1 text-xs text-[#475569]">Reviewed this session</div>
                </div>
                <div className="p-4">
                  <div className="font-mono text-2xl font-medium text-[#101418] tabular-nums">
                    {currentSrs.intervalDays}d
                  </div>
                  <div className="mt-1 text-xs text-[#475569]">Current card interval</div>
                </div>
              </div>
            </div>

            {/* Right Active Flashcard Stage (8 cols) */}
            <div className="rounded-xl drafting-surface flex flex-col items-center justify-between border-t border-[#E2E8F0] p-6 sm:p-10 lg:col-span-8 lg:border-t-0">
              <div className="flex w-full items-center justify-between text-xs text-[#475569] font-mono tabular-nums">
                <span>
                  Card {safeCardIndex + 1} / {flashcardDeck.length}
                </span>
                <span>
                  Ease {currentSrs.ease.toFixed(2)} · Reps {currentSrs.repetitions}
                </span>
              </div>

              <div className="my-8 flex w-full max-w-lg flex-col items-center border border-[#101418] bg-[#F4F5F4] p-8 text-center">
                {!cardFlipped ? (
                  <>
                    <span className="font-mono text-xs text-[#64748B]">Recall Pinyin, Meaning &amp; Strokes</span>
                    <div className="my-6 font-hanzi text-8xl text-[#101418]">
                      {currentCard.char}
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => speakMandarin(currentCard.char)}
                        className="rounded-lg inline-flex items-center gap-1.5 border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-medium text-[#101418] hover:border-[#101418] cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" /> Play Audio
                      </button>
                      <button
                        type="button"
                        onClick={() => setCardFlipped(true)}
                        className="bg-[#101418] px-6 py-2 text-xs font-semibold text-white hover:bg-[#B83227] cursor-pointer"
                      >
                        Show Answer
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex w-full flex-col items-center">
                    <div className="flex flex-col items-center gap-6 sm:flex-row sm:text-left">
                      <HanziCanvas
                        char={currentCard.char}
                        size={150}
                        mode="animate"
                        gridStyle="tianzige"
                        autoAnimate
                      />
                      <div>
                        <div className="font-mono text-xl text-[#B83227]">{currentCard.pinyin}</div>
                        <div className="mt-1 text-base font-semibold text-[#101418]">
                          {currentCard.meaning}
                        </div>
                        <div className="mt-2 font-mono text-xs text-[#475569]">
                          Radical: {currentCard.radical} · {currentCard.structure}
                        </div>
                        {currentCard.examples[0] && (
                          <div className="mt-2 text-xs text-[#475569]">
                            Example: <span className="font-hanzi text-sm text-[#101418]">{currentCard.examples[0].word}</span> ({currentCard.examples[0].meaning})
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-8 grid w-full grid-cols-4 gap-2 border-t border-[#E2E8F0] pt-5">
                      {(
                        [
                          { id: 'again', label: 'Again', sub: '1d', accent: 'hover:bg-[#B83227] hover:text-white hover:border-[#B83227]' },
                          { id: 'hard', label: 'Hard', sub: '1–2d', accent: 'hover:bg-[#101418] hover:text-white' },
                          { id: 'good', label: 'Good', sub: currentSrs.repetitions === 0 ? '1d' : '6d+', accent: 'bg-[#101418] text-white hover:bg-[#1F5E4B]' },
                          { id: 'easy', label: 'Easy', sub: '4d+', accent: 'hover:bg-[#1F5E4B] hover:text-white hover:border-[#1F5E4B]' },
                        ] as const
                      ).map((btn) => (
                        <button
                          key={btn.id}
                          type="button"
                          onClick={() => handleRateFlashcard(btn.id)}
                          className={`rounded-lg border border-[#101418] px-2 py-2.5 text-center cursor-pointer transition-colors ${
                            btn.id === 'good' ? btn.accent : `bg-white text-[#101418] ${btn.accent}`
                          }`}
                        >
                          <div className="text-xs font-semibold">{btn.label}</div>
                          <div className="font-mono text-[10px] opacity-75">{btn.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <p className="text-xs text-[#64748B]">
                Rate your recall honestly after flipping to optimize long-term retention.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          TAB 4: AUDIO DICTATION PRACTICE
         ============================================================ */}
      {subTab === 'dictation' && (
        <section className="bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-[#E2E8F0]">
            {/* Left Audio Prompt Panel (5 cols) */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5">
              <div>
                <p className="font-mono text-xs text-[#B83227]">
                  Active Listening &amp; Memory Recall
                </p>
                <h2 className="mt-2 font-editorial text-2xl font-medium">
                  Mandarin Audio Dictation
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  Listen to the pronunciation clue and write the Chinese character from memory on
                  the blank grid. Reveal the guide only when you need a hint.
                </p>

                <div className="mt-6 border border-[#E2E8F0] bg-[#F4F5F4] p-5">
                  <div className="font-mono text-xs text-[#475569] tabular-nums">
                    Prompt {(dictIndex % dictationDeck.length) + 1} of {dictationDeck.length}
                  </div>
                  <div className="mt-2 text-lg font-semibold text-[#101418]">
                    Meaning: “{activeDictEntry.meaning}”
                  </div>
                  <div className="mt-1 font-mono text-sm text-[#B83227]">
                    Pinyin: {activeDictEntry.pinyin}
                  </div>
                  {dictRevealed && (
                    <div className="mt-3 border-t border-[#E2E8F0] pt-3">
                      <span className="text-xs text-[#475569]">Answer: </span>
                      <span className="font-hanzi text-2xl text-[#101418]">
                        {activeDictEntry.char}
                      </span>
                    </div>
                  )}

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void speakMandarin(activeDictEntry.char, 0.95)}
                      className="rounded-lg inline-flex items-center gap-1.5 bg-[#101418] px-4 py-2 text-xs font-medium text-white hover:bg-[#B83227] cursor-pointer"
                    >
                      {speechState.activeText === activeDictEntry.char &&
                      speechState.status === 'loading' ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Volume2 className="h-3.5 w-3.5" />
                      )}{' '}
                      Play Normal
                    </button>
                    <button
                      type="button"
                      onClick={() => void speakMandarin(activeDictEntry.char, 0.65)}
                      className="border border-[#101418] bg-white px-4 py-2 text-xs font-medium text-[#101418] hover:bg-[#F1F5F9] cursor-pointer"
                    >
                      Play Slow
                    </button>
                    <div className="ml-auto flex border border-[#E2E8F0] bg-white">
                      {(
                        [
                          { id: 'Kore', label: 'Female' },
                          { id: 'Puck', label: 'Male' },
                        ] as { id: MandarinVoice; label: string }[]
                      ).map((v) => (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setPreferredVoice(v.id)}
                          className={`rounded-lg px-2.5 py-1.5 text-[11px] font-medium cursor-pointer ${
                            speechState.voice === v.id
                              ? 'bg-[#101418] text-white'
                              : 'text-[#475569] hover:text-[#101418]'
                          }`}
                        >
                          {v.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 divide-x divide-[#E2E8F0] border border-[#E2E8F0]">
                <div className="p-4">
                  <div className="font-mono text-xl font-medium tabular-nums">{dictCompleted}</div>
                  <div className="text-xs text-[#475569]">Characters recalled</div>
                </div>
                <div className="p-4">
                  <div className="font-mono text-xl font-medium tabular-nums">{dictMistakes}</div>
                  <div className="text-xs text-[#475569]">Current mistakes</div>
                </div>
              </div>
            </div>

            {/* Right Blank Recall Grid (7 cols) */}
            <div className="rounded-xl drafting-surface flex flex-col items-center justify-between border-t border-[#E2E8F0] p-6 sm:p-10 lg:col-span-7 lg:border-t-0">
              <HanziCanvas
                key={`dict-${activeDictEntry.char}-${dictRevealed}-${dictNonce}`}
                ref={dictCanvasRef}
                char={activeDictEntry.char}
                size={290}
                mode="quiz"
                gridStyle="tianzige"
                showOutline={dictRevealed}
                highlightRadical
                onStrokeComplete={({ totalMistakes }) => setDictMistakes(totalMistakes)}
                onQuizComplete={({ totalMistakes }) => {
                  setDictMistakes(totalMistakes);
                  setDictRevealed(true);
                  setDictCompleted((c) => c + 1);
                }}
              />

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setDictRevealed((v) => !v)}
                  className="rounded-lg inline-flex items-center gap-1.5 border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-medium text-[#101418] hover:border-[#101418] cursor-pointer"
                >
                  {dictRevealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {dictRevealed ? 'Hide Outline' : 'Reveal Character'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDictMistakes(0);
                    setDictNonce((n) => n + 1);
                  }}
                  className="border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-medium text-[#101418] hover:border-[#101418] cursor-pointer"
                >
                  Clear Grid
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDictIndex((i) => (i + 1) % dictationDeck.length);
                    setDictRevealed(false);
                    setDictMistakes(0);
                    setDictNonce((n) => n + 1);
                  }}
                  className="bg-[#101418] px-5 py-2 text-xs font-medium text-white hover:bg-[#B83227] cursor-pointer"
                >
                  Next Word →
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          TAB 5: HANZI STICKER MATCH (INTERACTIVE MATCHING GAME)
         ============================================================ */}
      {subTab === 'match' && (
        <section className="bg-white">
          <div className="p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 lg:flex-row lg:items-center">
              <div>
                <p className="font-mono text-xs text-[#B83227]">
                  Visual Recognition · Pinyin &amp; Meaning Pairing
                </p>
                <h2 className="mt-1 font-editorial text-2xl font-medium">Hanzi Sticker Match</h2>
                <p className="mt-1 text-xs text-[#475569]">
                  Match each Chinese character tile to its pinyin and English meaning tile. Every
                  correct match plays authentic Beijing Putonghua pronunciation.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex border border-[#E2E8F0] bg-[#F4F5F4] p-1">
                  {(
                    [
                      { id: 'hsk1', label: 'HSK 1' },
                      { id: 'hsk2', label: 'HSK 2' },
                      { id: 'hsk3', label: 'HSK 3' },
                      { id: 'hsk4', label: 'HSK 4' },
                      { id: 'saved', label: 'Vault' },
                    ] as const
                  ).map((src) => (
                    <button
                      key={src.id}
                      type="button"
                      onClick={() => {
                        setMatchSource(src.id);
                        resetStickerMatch();
                      }}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                        matchSource === src.id
                          ? 'bg-[#101418] text-white'
                          : 'text-[#475569] hover:text-[#101418]'
                      }`}
                    >
                      {src.label}
                    </button>
                  ))}
                </div>

                <div className="flex border border-[#E2E8F0] bg-[#F4F5F4] p-1">
                  {([6, 8, 12] as const).map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => {
                        setMatchPairCount(cnt);
                        resetStickerMatch();
                      }}
                      className={`rounded-lg px-2.5 py-1.5 font-mono text-xs cursor-pointer ${
                        matchPairCount === cnt
                          ? 'bg-[#101418] text-white'
                          : 'text-[#475569] hover:text-[#101418]'
                      }`}
                    >
                      {cnt} Pairs
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => resetStickerMatch()}
                  className="rounded-lg inline-flex items-center gap-1.5 bg-[#101418] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#B83227] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> New Round
                </button>
              </div>
            </div>

            {/* Telemetry Strip */}
            <div className="mt-5 grid grid-cols-3 divide-x divide-[#E2E8F0] border border-[#E2E8F0] bg-[#F4F5F4]">
              <div className="p-4">
                <div className="font-mono text-xl font-medium tabular-nums">
                  {matchedPairIds.length} / {stickerMatchCards.length / 2}
                </div>
                <div className="text-xs text-[#475569]">Pairs matched</div>
              </div>
              <div className="p-4">
                <div className="font-mono text-xl font-medium tabular-nums">{matchMoves}</div>
                <div className="text-xs text-[#475569]">Attempts</div>
              </div>
              <div className="p-4">
                <div className="font-mono text-xl font-medium tabular-nums">
                  {Math.floor(matchElapsedSec / 60)}:
                  {String(matchElapsedSec % 60).padStart(2, '0')}
                </div>
                <div className="text-xs text-[#475569]">Elapsed time</div>
              </div>
            </div>

            {/* Completion Banner */}
            {matchComplete && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border border-[#1F5E4B] bg-[#1F5E4B]/5 p-5">
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-[#1F5E4B]">
                    Round Complete
                  </div>
                  <p className="mt-1 text-sm text-[#101418]">
                    Matched all {stickerMatchCards.length / 2} pairs in {matchMoves} attempts (
                    {matchMoves > 0
                      ? Math.round(((stickerMatchCards.length / 2) / matchMoves) * 100)
                      : 100}
                    % accuracy).
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onPracticeQueueChange(matchedPairIds.join(''));
                      onSubTabChange('drill');
                    }}
                    className="bg-[#101418] px-4 py-2 text-xs font-medium text-white hover:bg-[#B83227] cursor-pointer"
                  >
                    Write These Characters →
                  </button>
                  <button
                    type="button"
                    onClick={() => resetStickerMatch()}
                    className="border border-[#101418] bg-white px-4 py-2 text-xs font-medium text-[#101418] hover:bg-[#F1F5F9] cursor-pointer"
                  >
                    Play Another Round
                  </button>
                </div>
              </div>
            )}

            {/* Exposed-Grid Matching Tile Board */}
            <div className="mt-6 grid grid-cols-2 border-t border-l border-[#E2E8F0] sm:grid-cols-3 md:grid-cols-4">
              {stickerMatchCards.map((card) => {
                const isMatched = matchedPairIds.includes(card.pairId);
                const isSelected = selectedTileIds.includes(card.id);
                const isMismatch = mismatchIds.includes(card.id);

                return (
                  <button
                    key={card.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleTileClick(card.id)}
                    className={`flex min-h-[112px] flex-col items-center justify-center border-r border-b border-[#E2E8F0] p-4 text-center transition-colors ${
                      isMatched
                        ? 'bg-[#F4F5F4] text-[#64748B] opacity-45 cursor-default'
                        : isMismatch
                          ? 'bg-[#B83227] text-white cursor-pointer'
                          : isSelected
                            ? 'bg-[#101418] text-white cursor-pointer'
                            : 'bg-white text-[#101418] hover:bg-[#F4F5F4] cursor-pointer'
                    }`}
                  >
                    {card.kind === 'hanzi' ? (
                      <>
                        <span className="font-hanzi text-4xl">{card.char}</span>
                        <span className="mt-1.5 font-mono text-[10px] uppercase tracking-wider opacity-60">
                          {isMatched ? 'Matched' : 'Hanzi'}
                        </span>
                      </>
                    ) : (
                      <>
                        <span
                          className={`font-mono text-sm font-medium ${
                            isSelected || isMismatch ? 'text-white' : 'text-[#B83227]'
                          }`}
                        >
                          {card.pinyin}
                        </span>
                        <span className="mt-1 line-clamp-2 text-xs leading-snug">
                          {card.meaning}
                        </span>
                      </>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Quick Tang Poem Switch Link */}
            <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-xs text-[#475569]">
              <span>
                Want sentence writing instead? Switch to Sentence &amp; Passage ({CLASSIC_POEMS.length}{' '}
                Tang poems available).
              </span>
              <button
                type="button"
                onClick={() => onSubTabChange('sentence')}
                className="font-medium text-[#101418] underline underline-offset-4 hover:text-[#B83227] cursor-pointer"
              >
                Open Passage Mode →
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          TAB 6: REAL-TIME SPEAKING & TONE TRAINER
         ============================================================ */}
      {subTab === 'speaking' && (
        <SpeakingToneTrainerPanel onOpenChar={onOpenChar} />
      )}
    </div>
  );
}
