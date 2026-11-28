import { useEffect, useMemo, useState } from 'react';
import { Download, PenLine, Printer, Volume2 } from 'lucide-react';
import { HANZI_CATALOG } from '../data/hanziCatalog';
import { WORKSHEET_PACKS } from '../data/poetryAndPinyin';
import {
  getLoadedHanziDict,
  loadFullHanziDict,
  subscribeDictReady,
  type FullHanziDict,
} from '../utils/datasetLoader';
import {
  analyzeHskText,
  buildWorksheetRows,
  calculateChineseZodiac,
  convertToPinyinTokens,
  generateChineseNames,
  type NameStyle,
} from '../utils/hanziLogic';
import { speakMandarin } from '../utils/speech';
import {
  GridOverlaySvg,
  HanziCanvas,
  StrokeSequenceStrip,
  type GridStyle,
} from './HanziCanvas';

export type WorksheetsSubTab = 'generator' | 'hsk-checker' | 'pinyin' | 'culture';

interface WorksheetsViewProps {
  subTab: WorksheetsSubTab;
  onSubTabChange: (tab: WorksheetsSubTab) => void;
  worksheetInput: string;
  onWorksheetInputChange: (val: string) => void;
  sheetMode?: 'characters' | 'blank-paper';
  onSheetModeChange?: (mode: 'characters' | 'blank-paper') => void;
  savedChars: string[];
  onOpenChar: (char: string) => void;
  onPracticeChars: (chars: string) => void;
}

const GRID_COLOR_OPTIONS = [
  { id: 'jade', label: 'Jade Green', stroke: '#99D5CD', border: '#5A9E95' },
  { id: 'slate', label: 'Slate Gray', stroke: '#CBD5E1', border: '#94A3B8' },
  { id: 'classic-red', label: 'Classic Red', stroke: '#E5A8A3', border: '#D47B73' },
] as const;

export function WorksheetsView({
  subTab,
  onSubTabChange,
  worksheetInput,
  onWorksheetInputChange,
  sheetMode: controlledSheetMode,
  onSheetModeChange,
  savedChars,
  onOpenChar,
  onPracticeChars,
}: WorksheetsViewProps) {
  // ---- Worksheet Generator State (Pro Unlimited Unlocked) ----
  const [internalSheetMode, setInternalSheetMode] = useState<'characters' | 'blank-paper'>(
    controlledSheetMode ?? 'characters'
  );
  const sheetMode = controlledSheetMode ?? internalSheetMode;
  const setSheetMode = (mode: 'characters' | 'blank-paper') => {
    setInternalSheetMode(mode);
    onSheetModeChange?.(mode);
  };
  const [blankRowCount, setBlankRowCount] = useState(12);
  const [sheetTitle, setSheetTitle] = useState('Chinese Character Stroke Order Practice');
  const [gridStyle, setGridStyle] = useState<GridStyle>('mizige');
  const [gridColorId, setGridColorId] = useState<(typeof GRID_COLOR_OPTIONS)[number]['id']>('jade');
  const [boxesPerRow, setBoxesPerRow] = useState(10);
  const [traceCount, setTraceCount] = useState(3);
  const [showStrokeSteps, setShowStrokeSteps] = useState(true);
  const [showPinyinHeader, setShowPinyinHeader] = useState(true);
  const [pageFormat, setPageFormat] = useState<'A4' | 'Letter'>('A4');

  // Full 9,574-char dictionary for accurate glosses & full HSK 1–9 character grading
  const [fullDict, setFullDict] = useState<FullHanziDict | null>(getLoadedHanziDict);

  useEffect(() => {
    const unsub = subscribeDictReady(() => setFullDict(getLoadedHanziDict()));
    if (!getLoadedHanziDict()) void loadFullHanziDict().then(setFullDict).catch(() => {});
    return unsub;
  }, []);

  // ---- HSK Level Checker State (Pro Unlimited Unlocked) ----
  const [hskInput, setHskInput] = useState(
    '我每天学习汉语和写汉字。今天是晴天，我和朋友一起喝茶、读书，觉得笔顺非常重要，文化也很优雅。'
  );
  const [hskVersion, setHskVersion] = useState<'3.0' | '2.0'>('3.0');

  // ---- Pinyin Converter State ----
  const [pinyinInput, setPinyinInput] = useState(
    '床前明月光，疑是地上霜。举头望明月，低头思故乡。'
  );
  const [pinyinMode, setPinyinMode] = useState<'ruby' | 'symbol' | 'numeric'>('ruby');

  // ---- Culture Tools State ----
  const [birthYear, setBirthYear] = useState(1998);
  const [englishName, setEnglishName] = useState('Clara');
  const [nameStyle, setNameStyle] = useState<NameStyle>('scholarly');

  const activeGridColor =
    GRID_COLOR_OPTIONS.find((c) => c.id === gridColorId) || GRID_COLOR_OPTIONS[0];

  const worksheetRows = useMemo(
    () => buildWorksheetRows(worksheetInput, boxesPerRow, traceCount, HANZI_CATALOG, fullDict),
    [worksheetInput, boxesPerRow, traceCount, fullDict]
  );

  const hskAnalysis = useMemo(
    () => analyzeHskText(hskInput, hskVersion, HANZI_CATALOG, fullDict),
    [hskInput, hskVersion, fullDict]
  );

  const pinyinTokens = useMemo(
    () => convertToPinyinTokens(pinyinInput),
    [pinyinInput]
  );

  const zodiacResult = useMemo(() => calculateChineseZodiac(birthYear), [birthYear]);
  const generatedNames = useMemo(
    () => generateChineseNames(englishName, nameStyle),
    [englishName, nameStyle]
  );

  const handleDownloadHtmlSheet = () => {
    const htmlBody =
      sheetMode === 'blank-paper'
        ? `<table class="blank-table">${Array.from({ length: blankRowCount })
            .map(
              () =>
                `<tr>${Array.from({ length: boxesPerRow })
                  .map(() => `<td class="box"></td>`)
                  .join('')}</tr>`
            )
            .join('')}</table>`
        : worksheetRows
            .map((row) => {
              const boxes = [
                `<td class="box specimen">${row.char}</td>`,
                ...Array.from({ length: row.traceBoxes }).map(
                  () => `<td class="box trace">${row.char}</td>`
                ),
                ...Array.from({ length: row.blankBoxes }).map(() => `<td class="box"></td>`),
              ].join('');
              return `
          <div class="row">
            ${
              showPinyinHeader
                ? `<div class="meta"><strong>${row.char}</strong> &nbsp; ${row.pinyin} — ${row.meaning}</div>`
                : ''
            }
            <table><tr>${boxes}</tr></table>
          </div>`;
            })
            .join('');

    const docHtml = `<!doctype html>
<html lang="zh">
<head>
<meta charset="utf-8" />
<title>${sheetTitle}</title>
<style>
  body { font-family: "Noto Serif SC", Georgia, serif; margin: 24px; color: #111; }
  h1 { font-size: 18px; margin-bottom: 16px; border-bottom: 1px solid #111; padding-bottom: 8px; }
  .row { margin-bottom: 16px; page-break-inside: avoid; }
  .meta { font-family: sans-serif; font-size: 12px; color: #444; margin-bottom: 6px; }
  table { border-collapse: collapse; width: 100%; table-layout: fixed; }
  .box {
    border: 1px solid ${activeGridColor.border};
    height: 58px;
    text-align: center;
    font-size: 34px;
    vertical-align: middle;
    background-image:
      linear-gradient(to right, transparent 49.5%, ${activeGridColor.stroke} 49.5%, ${activeGridColor.stroke} 50.5%, transparent 50.5%),
      linear-gradient(to bottom, transparent 49.5%, ${activeGridColor.stroke} 49.5%, ${activeGridColor.stroke} 50.5%, transparent 50.5%);
  }
  .specimen { color: #111; }
  .trace { color: #c8c4bc; }
</style>
</head>
<body>
  <h1>${sheetTitle} (${pageFormat})</h1>
  ${htmlBody}
</body>
</html>`;

    const blob = new Blob([docHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download =
      sheetMode === 'blank-paper'
        ? `zixing-blank-${gridStyle}-${pageFormat}.html`
        : `zixing-worksheet-${worksheetRows.length}chars.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white text-[#0F172A]">
      {/* Modern Platform Workspace Header (Hidden in Print) */}
      <section className="no-print border-b border-slate-200 bg-white px-6 py-7 sm:px-8">
        <p className="text-xs font-medium text-[#0F766E]">
          Study Sheets · HSK Text Diagnostic · Pinyin Converter · Cultural Tools
        </p>
        <h1 className="mt-1.5 font-editorial text-2xl font-bold text-[#0F172A] sm:text-3xl">
          Printable Worksheets &amp; Language Utilities
        </h1>
      </section>

      {/* Sleek Segmented Workspace Sub-Tab Bar (Hidden in Print) */}
      <div
        role="tablist"
        aria-label="Worksheet and utility tools"
        className="no-print flex items-center gap-1.5 overflow-x-auto border-b border-slate-200 bg-slate-50 px-6 py-2.5 sm:px-8"
      >
        {(
          [
            { id: 'generator', label: 'Worksheet Generator' },
            { id: 'hsk-checker', label: 'HSK Level Checker' },
            { id: 'pinyin', label: 'Pinyin Converter' },
            { id: 'culture', label: 'Zodiac & Name Tools' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={subTab === tab.id}
            onClick={() => onSubTabChange(tab.id)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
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
          TAB 1: PRINTABLE WORKSHEET GENERATOR
         ============================================================ */}
      {subTab === 'generator' && (
        <section className="bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-[#E2E8F0]">
            {/* Left Configuration Panel (4 cols, hidden when printing) */}
            <div className="no-print border-b border-[#E2E8F0] bg-white p-6 sm:p-8 lg:col-span-4 lg:border-b-0">
              <div className="flex items-baseline justify-between border-b border-[#E2E8F0] pb-4">
                <h2 className="font-editorial text-xl font-medium">Sheet Settings</h2>
                <span className="font-mono text-xs text-[#1F5E4B] tabular-nums">
                  {sheetMode === 'blank-paper'
                    ? `${blankRowCount * boxesPerRow} blank squares`
                    : `${worksheetRows.length} / 1,000 chars`}
                </span>
              </div>

              <div className="mt-5 space-y-5">
                {/* Sheet Mode: Character Practice vs Blank Chinese Writing Paper */}
                <div>
                  <span className="text-xs font-semibold text-[#0F172A]">Paper Type</span>
                  <div className="mt-2 grid grid-cols-2 border border-[#0F172A]">
                    <button
                      type="button"
                      onClick={() => setSheetMode('characters')}
                      className={`py-2 text-xs font-medium cursor-pointer ${
                        sheetMode === 'characters'
                          ? 'bg-[#0F172A] text-white'
                          : 'bg-white text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      Character Practice
                    </button>
                    <button
                      type="button"
                      onClick={() => setSheetMode('blank-paper')}
                      className={`py-2 text-xs font-medium cursor-pointer ${
                        sheetMode === 'blank-paper'
                          ? 'bg-[#0F172A] text-white'
                          : 'bg-white text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      Blank Writing Paper
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="ws-title" className="text-xs font-semibold text-[#0F172A]">
                    Worksheet Header Title
                  </label>
                  <input
                    id="ws-title"
                    type="text"
                    value={sheetTitle}
                    onChange={(e) => setSheetTitle(e.target.value)}
                    className="mt-1.5 w-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#0F172A] focus:outline-none"
                  />
                </div>

                {sheetMode === 'blank-paper' ? (
                  <div>
                    <label htmlFor="blank-rows" className="block text-xs font-semibold text-[#0F172A]">
                      Grid Rows per Sheet:{' '}
                      <strong className="font-mono text-[#0F766E]">{blankRowCount}</strong>
                    </label>
                    <input
                      id="blank-rows"
                      type="range"
                      min={4}
                      max={16}
                      value={blankRowCount}
                      onChange={(e) => setBlankRowCount(Number(e.target.value))}
                      className="mt-2 w-full accent-[#0F766E]"
                    />
                    <p className="mt-1.5 text-[11px] text-[#475569]">
                      Generates pure blank Mi Zi Ge, Tian Zi Ge, or Hui Gong Ge Chinese writing
                      paper ready for A4 or US Letter printing.
                    </p>
                  </div>
                ) : (
                  <div>
                    <label htmlFor="ws-chars" className="text-xs font-semibold text-[#0F172A]">
                      Characters to Print (Up to 1,000)
                    </label>
                    <textarea
                      id="ws-chars"
                      rows={3}
                      value={worksheetInput}
                      onChange={(e) => onWorksheetInputChange(e.target.value)}
                      placeholder="Paste Chinese characters or sentences..."
                      className="mt-1.5 w-full border border-[#0F172A] bg-[#F8FAFC] p-3 font-hanzi text-lg text-[#0F172A] focus:outline-none"
                    />
                    <div className="mt-2.5 text-[11px] font-medium text-[#475569]">
                      Ready-Made Printable Packs:
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {WORKSHEET_PACKS.map((pack) => (
                        <button
                          key={pack.id}
                          type="button"
                          onClick={() => {
                            onWorksheetInputChange(pack.chars);
                            setSheetTitle(pack.label);
                          }}
                          className="border border-[#E2E8F0] px-2 py-1 text-[11px] text-[#475569] hover:border-[#0F172A] hover:text-[#0F172A] cursor-pointer"
                        >
                          {pack.label}
                        </button>
                      ))}
                      {savedChars.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            onWorksheetInputChange(savedChars.join(''));
                            setSheetTitle('My Saved Vocabulary Sheet');
                          }}
                          className="border border-[#0F766E] px-2 py-1 text-[11px] text-[#0F766E] hover:bg-[#0F766E] hover:text-white cursor-pointer"
                        >
                          My Vocab ({savedChars.length})
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Grid Style */}
                <div>
                  <span className="text-xs font-semibold text-[#0F172A]">Grid Style</span>
                  <div className="mt-2 grid grid-cols-3 border border-[#E2E8F0]">
                    {(
                      [
                        { id: 'mizige', label: 'Mi Zi Ge' },
                        { id: 'tianzige', label: 'Tian Zi Ge' },
                        { id: 'huigongge', label: 'Hui Gong' },
                      ] as const
                    ).map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setGridStyle(g.id)}
                        className={`py-2 text-xs font-medium cursor-pointer ${
                          gridStyle === g.id
                            ? 'bg-[#0F172A] text-white'
                            : 'bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A]'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Grid Color & Paper Size */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs font-semibold text-[#0F172A]">Grid Ink</span>
                    <div className="mt-2 flex flex-col gap-1">
                      {GRID_COLOR_OPTIONS.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setGridColorId(c.id)}
                          className={`flex items-center justify-between border px-2.5 py-1.5 text-xs cursor-pointer ${
                            gridColorId === c.id
                              ? 'border-[#0F172A] bg-[#0F172A] text-white'
                              : 'border-[#E2E8F0] bg-white text-[#475569]'
                          }`}
                        >
                          <span>{c.label}</span>
                          <span
                            className="h-2.5 w-2.5 border border-black/20"
                            style={{ backgroundColor: c.border }}
                            aria-hidden="true"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-[#0F172A]">Paper Format</span>
                    <div className="mt-2 grid grid-cols-2 border border-[#E2E8F0]">
                      {(['A4', 'Letter'] as const).map((fmt) => (
                        <button
                          key={fmt}
                          type="button"
                          onClick={() => setPageFormat(fmt)}
                          className={`py-2 text-xs font-medium cursor-pointer ${
                            pageFormat === fmt
                              ? 'bg-[#0F172A] text-white'
                              : 'bg-[#F8FAFC] text-[#475569]'
                          }`}
                        >
                          {fmt}
                        </button>
                      ))}
                    </div>

                    <label htmlFor="boxes-per-row" className="mt-3 block text-xs text-[#475569]">
                      Boxes / Row: <strong className="font-mono text-[#0F172A]">{boxesPerRow}</strong>
                    </label>
                    <input
                      id="boxes-per-row"
                      type="range"
                      min={6}
                      max={12}
                      value={boxesPerRow}
                      onChange={(e) => setBoxesPerRow(Number(e.target.value))}
                      className="mt-1 w-full accent-[#0F766E]"
                    />

                    {sheetMode === 'characters' && (
                      <>
                        <label htmlFor="trace-count" className="mt-2 block text-xs text-[#475569]">
                          Faded Traces: <strong className="font-mono text-[#0F172A]">{traceCount}</strong>
                        </label>
                        <input
                          id="trace-count"
                          type="range"
                          min={0}
                          max={Math.max(1, boxesPerRow - 2)}
                          value={traceCount}
                          onChange={(e) => setTraceCount(Number(e.target.value))}
                          className="mt-1 w-full accent-[#0F766E]"
                        />
                      </>
                    )}
                  </div>
                </div>

                {/* Toggles (Character Practice mode only) */}
                {sheetMode === 'characters' && (
                  <div className="space-y-2 border-t border-[#E2E8F0] pt-4 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showStrokeSteps}
                        onChange={(e) => setShowStrokeSteps(e.target.checked)}
                        className="accent-[#0F172A]"
                      />
                      <span>Include stroke-order step sequence row</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showPinyinHeader}
                        onChange={(e) => setShowPinyinHeader(e.target.checked)}
                        className="accent-[#0F172A]"
                      />
                      <span>Show Pinyin &amp; English meaning header</span>
                    </label>
                  </div>
                )}

                {/* Export Actions */}
                <div className="flex flex-col gap-2 border-t border-[#E2E8F0] pt-4">
                  <button
                    type="button"
                    disabled={sheetMode === 'characters' && worksheetRows.length === 0}
                    onClick={() => window.print()}
                    className="rounded-lg inline-flex items-center justify-center gap-2 bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0F766E] cursor-pointer disabled:opacity-40"
                  >
                    <Printer className="h-3.5 w-3.5" /> Print / Save Clean PDF ({pageFormat})
                  </button>
                  <button
                    type="button"
                    disabled={sheetMode === 'characters' && worksheetRows.length === 0}
                    onClick={handleDownloadHtmlSheet}
                    className="rounded-lg inline-flex items-center justify-center gap-2 border border-[#0F172A] bg-white px-4 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer disabled:opacity-40"
                  >
                    <Download className="h-3.5 w-3.5" /> Export Standalone HTML Sheet
                  </button>
                </div>
              </div>
            </div>

            {/* Right Live Print-Ready Preview Sheet (8 cols) */}
            <div className="drafting-surface p-6 sm:p-10 lg:col-span-8">
              <div
                data-testid="worksheet-preview-sheet"
                className="print-sheet border border-[#CBD5E1] bg-white p-6 sm:p-10"
              >
                {/* Sheet Masthead */}
                <div className="flex items-end justify-between border-b border-[#0F172A] pb-4">
                  <div>
                    <h2 className="font-editorial text-2xl font-medium text-[#0F172A]">
                      {sheetMode === 'blank-paper'
                        ? sheetTitle || 'Blank Chinese Calligraphy Paper'
                        : sheetTitle || 'Chinese Character Practice Sheet'}
                    </h2>
                    <div className="mt-1 font-mono text-[11px] text-[#475569] tabular-nums">
                      {sheetMode === 'blank-paper'
                        ? `${blankRowCount} Rows × ${boxesPerRow} Squares`
                        : `${worksheetRows.length} Characters`}{' '}
                      · {pageFormat} · Name: ___________________ · Date: ____________
                    </div>
                  </div>
                  <div className="font-mono text-[11px] text-[#64748B]">
                    Watermark-Free Archival Grid
                  </div>
                </div>

                {sheetMode === 'blank-paper' ? (
                  <div className="mt-6 space-y-3">
                    {Array.from({ length: blankRowCount }).map((_, rIdx) => (
                      <div
                        key={`blank-row-${rIdx}`}
                        className="print-break-avoid grid border-t border-l"
                        style={{
                          gridTemplateColumns: `repeat(${boxesPerRow}, minmax(0, 1fr))`,
                          borderColor: activeGridColor.border,
                        }}
                      >
                        {Array.from({ length: boxesPerRow }).map((__, cIdx) => (
                          <div
                            key={`cell-${rIdx}-${cIdx}`}
                            className="relative aspect-square border-r border-b bg-white"
                            style={{ borderColor: activeGridColor.border }}
                          >
                            <GridOverlaySvg style={gridStyle} color={activeGridColor.stroke} />
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                ) : worksheetRows.length === 0 ? (
                  <div className="py-16 text-center text-sm text-[#475569]">
                    Enter at least one Chinese character on the left to generate your practice sheet.
                  </div>
                ) : (
                  <div className="mt-6 space-y-6">
                    {worksheetRows.map((row, rIdx) => (
                      <div key={`${row.char}-${rIdx}`} className="print-break-avoid">
                        {/* Character Pinyin & Meaning Header */}
                        {showPinyinHeader && (
                          <div className="mb-1.5 flex items-baseline justify-between gap-2 text-xs">
                            <div className="flex items-baseline gap-2.5">
                              <span className="font-mono text-sm font-medium text-[#0F766E]">
                                {row.pinyin}
                              </span>
                              <span className="text-[#475569]">{row.meaning}</span>
                            </div>
                            <span className="font-mono text-[10px] text-[#64748B] tabular-nums">
                              #{rIdx + 1}
                            </span>
                          </div>
                        )}

                        {/* Canonical Stroke-by-Stroke Step Strip */}
                        {showStrokeSteps && (
                          <div className="mb-2">
                            <StrokeSequenceStrip char={row.char} frameSize={30} maxFrames={16} />
                          </div>
                        )}

                        {/* Practice Grid Row */}
                        <div
                          className="grid border-t border-l"
                          style={{
                            gridTemplateColumns: `repeat(${boxesPerRow}, minmax(0, 1fr))`,
                            borderColor: activeGridColor.border,
                          }}
                        >
                          {/* Specimen Cell */}
                          <div
                            className="relative flex aspect-square items-center justify-center border-r border-b bg-white"
                            style={{ borderColor: activeGridColor.border }}
                          >
                            <GridOverlaySvg style={gridStyle} color={activeGridColor.stroke} />
                            <span className="relative z-10 font-hanzi text-2xl sm:text-3xl text-[#0F172A]">
                              {row.char}
                            </span>
                          </div>

                          {/* Faded Tracing Cells */}
                          {Array.from({ length: row.traceBoxes }).map((_, tIdx) => (
                            <div
                              key={`t-${tIdx}`}
                              className="relative flex aspect-square items-center justify-center border-r border-b bg-white"
                              style={{ borderColor: activeGridColor.border }}
                            >
                              <GridOverlaySvg style={gridStyle} color={activeGridColor.stroke} />
                              <span className="relative z-10 font-hanzi text-2xl sm:text-3xl text-[#D8D8D2]">
                                {row.char}
                              </span>
                            </div>
                          ))}

                          {/* Blank Practice Cells */}
                          {Array.from({ length: row.blankBoxes }).map((_, bIdx) => (
                            <div
                              key={`b-${bIdx}`}
                              className="relative flex aspect-square items-center justify-center border-r border-b bg-white"
                              style={{ borderColor: activeGridColor.border }}
                            >
                              <GridOverlaySvg style={gridStyle} color={activeGridColor.stroke} />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          TAB 2: HSK LEVEL CHECKER (UNLIMITED PRO UNLOCKED)
         ============================================================ */}
      {subTab === 'hsk-checker' && (
        <section className="bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-[#E2E8F0]">
            {/* Left Text Input (6 cols) */}
            <div className="p-6 sm:p-10 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold">HSK Level Checker</h2>
                  <p className="mt-1 text-xs text-[#475569]">
                    Paste any Chinese article, dialogue, or essay for instant band analysis.
                  </p>
                </div>
                <div className="flex border border-[#E2E8F0]">
                  {(['3.0', '2.0'] as const).map((ver) => (
                    <button
                      key={ver}
                      type="button"
                      onClick={() => setHskVersion(ver)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${
                        hskVersion === ver
                          ? 'bg-[#0F172A] text-white'
                          : 'bg-[#F8FAFC] text-[#475569]'
                      }`}
                    >
                      HSK {ver}
                    </button>
                  ))}
                </div>
              </div>

              <label htmlFor="hsk-checker-input" className="sr-only">
                Chinese text to evaluate for HSK level
              </label>
              <textarea
                id="hsk-checker-input"
                rows={5}
                value={hskInput}
                onChange={(e) => setHskInput(e.target.value)}
                placeholder="Paste Chinese text here..."
                className="mt-4 w-full border border-[#0F172A] bg-[#F8FAFC] p-4 font-hanzi text-lg leading-relaxed text-[#0F172A] focus:outline-none"
              />

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onPracticeChars(hskInput)}
                  className="rounded-lg inline-flex items-center gap-1.5 bg-[#0F172A] px-4 py-2 text-xs font-medium text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  <PenLine className="h-3.5 w-3.5" /> Drill These Characters
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onWorksheetInputChange(hskInput);
                    onSubTabChange('generator');
                  }}
                  className="border border-[#0F172A] bg-white px-4 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer"
                >
                  Generate Printable Sheet
                </button>
              </div>

              {/* Interactive Annotated Character Output */}
              <div className="mt-8 border-t border-[#E2E8F0] pt-5">
                <h3 className="text-xs font-semibold text-[#0F172A]">
                  Character-by-Character Annotation (Click any character to inspect stroke order)
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {hskAnalysis.tokens.map((tok, i) =>
                    !tok.isChinese ? (
                      <span key={i} className="self-end px-0.5 text-base text-[#64748B]">
                        {tok.char}
                      </span>
                    ) : (
                      <button
                        key={`${tok.char}-${i}`}
                        type="button"
                        onClick={() => onOpenChar(tok.char)}
                        className="group flex flex-col items-center border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1.5 hover:border-[#0F172A] hover:bg-white cursor-pointer"
                      >
                        <span className="font-mono text-[10px] text-[#475569]">{tok.pinyin}</span>
                        <span className="font-hanzi text-xl text-[#0F172A] group-hover:text-[#0F766E]">
                          {tok.char}
                        </span>
                        <span className="font-mono text-[9px] text-[#64748B]">
                          {tok.level === 'beyond'
                            ? 'Ext'
                            : tok.level === 7
                              ? 'HSK7-9'
                              : `HSK${tok.level}`}
                        </span>
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Right Quantitative Breakdown (6 cols) */}
            <div className="border-t border-[#E2E8F0] p-6 sm:p-8 lg:col-span-6 lg:border-t-0">
              <div className="grid grid-cols-3 divide-x divide-[#E2E8F0] border border-[#E2E8F0] bg-[#F8FAFC]">
                <div className="p-4">
                  <div
                    data-testid="hsk-total-chars"
                    className="font-mono text-2xl font-medium tabular-nums"
                  >
                    {hskAnalysis.totalChars}
                  </div>
                  <div className="mt-1 text-xs text-[#475569]">Total Hanzi</div>
                </div>
                <div className="p-4">
                  <div className="font-mono text-2xl font-medium tabular-nums">
                    {hskAnalysis.uniqueChars}
                  </div>
                  <div className="mt-1 text-xs text-[#475569]">Unique Hanzi</div>
                </div>
                <div className="p-4">
                  <div className="font-mono text-lg font-medium text-[#0F766E]">
                    {hskAnalysis.recommendedBand}
                  </div>
                  <div className="mt-1 text-xs text-[#475569]">Estimated Band</div>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <h3 className="text-xs font-semibold text-[#0F172A]">
                  HSK {hskVersion} Level Distribution
                </h3>
                {Object.entries(hskAnalysis.countsByLevel).map(([label, count]) => {
                  const pct = hskAnalysis.percentagesByLevel[label] || 0;
                  return (
                    <div key={label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[#0F172A]">{label}</span>
                        <span className="font-mono text-[#475569] tabular-nums">
                          {count} chars · {pct}%
                        </span>
                      </div>
                      <div className="h-2 w-full bg-[#F1F5F9]">
                        <div
                          className="h-full bg-[#0F172A] transition-all"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: label === 'HSK 1' ? '#0F766E' : '#0F172A',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          TAB 3: PINYIN CONVERTER
         ============================================================ */}
      {subTab === 'pinyin' && (
        <section className="bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-[#E2E8F0]">
            <div className="p-6 sm:p-10 lg:col-span-5">
              <h2 className="font-editorial text-2xl font-medium">Chinese to Pinyin Converter</h2>
              <p className="mt-1 text-xs text-[#475569]">
                Convert any Simplified or Traditional Chinese text into tone-marked ruby annotations
                or numeric pinyin with Mandarin audio playback.
              </p>

              <label htmlFor="pinyin-input" className="sr-only">
                Chinese text to convert to pinyin
              </label>
              <textarea
                id="pinyin-input"
                rows={5}
                value={pinyinInput}
                onChange={(e) => setPinyinInput(e.target.value)}
                className="mt-4 w-full border border-[#0F172A] bg-[#F8FAFC] p-4 font-hanzi text-lg leading-relaxed text-[#0F172A] focus:outline-none"
              />

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => speakMandarin(pinyinInput, 0.85)}
                  className="rounded-lg inline-flex items-center gap-1.5 bg-[#0F172A] px-4 py-2 text-xs font-medium text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Read Aloud
                </button>
                <div className="flex border border-[#E2E8F0]">
                  {(
                    [
                      { id: 'ruby', label: 'Ruby Annotated' },
                      { id: 'symbol', label: 'Tone Marks' },
                      { id: 'numeric', label: 'Tone Numbers' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPinyinMode(m.id)}
                      className={`rounded-lg px-3 py-2 text-xs font-medium cursor-pointer ${
                        pinyinMode === m.id
                          ? 'bg-[#0F172A] text-white'
                          : 'bg-[#F8FAFC] text-[#475569]'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#E2E8F0] p-6 sm:p-8 lg:col-span-7 lg:border-t-0">
              <div className="flex items-baseline justify-between border-b border-[#E2E8F0] pb-3">
                <span className="text-xs font-semibold text-[#0F172A]">Converted Output</span>
                <span className="font-mono text-xs text-[#64748B]">
                  Click any character to view stroke order
                </span>
              </div>

              <div className="mt-6">
                {pinyinMode === 'ruby' ? (
                  <div className="flex flex-wrap items-end gap-x-2 gap-y-4 leading-none">
                    {pinyinTokens.map((t, i) =>
                      !t.isChinese ? (
                        <span key={i} className="pb-1 text-xl text-[#64748B]">
                          {t.char}
                        </span>
                      ) : (
                        <button
                          key={`${t.char}-${i}`}
                          type="button"
                          onClick={() => onOpenChar(t.char)}
                          className="group flex flex-col items-center hover:text-[#0F766E] cursor-pointer"
                        >
                          <span className="font-mono text-xs text-[#0F766E]">{t.pinyin}</span>
                          <span className="mt-1 font-hanzi text-3xl text-[#0F172A] group-hover:text-[#0F766E]">
                            {t.char}
                          </span>
                        </button>
                      )
                    )}
                  </div>
                ) : (
                  <p className="font-mono text-base leading-loose text-[#0F172A]">
                    {pinyinTokens
                      .map((t) =>
                        !t.isChinese
                          ? t.char
                          : pinyinMode === 'symbol'
                            ? `${t.pinyin} `
                            : `${t.pinyinNum} `
                      )
                      .join('')}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          TAB 4: ZODIAC CALCULATOR & CHINESE NAME GENERATOR
         ============================================================ */}
      {subTab === 'culture' && (
        <section className="bg-white">
          <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            {/* Zodiac Calculator */}
            <div className="bg-white p-6 sm:p-10">
              <p className="font-mono text-xs text-[#475569]">Sexagenary Cycle (干支)</p>
              <h2 className="mt-1 font-editorial text-2xl font-medium">
                Chinese Zodiac Calculator
              </h2>

              <div className="mt-5 flex items-center gap-4">
                <label htmlFor="zodiac-year" className="text-xs font-semibold text-[#0F172A]">
                  Birth Year
                </label>
                <input
                  id="zodiac-year"
                  type="number"
                  min={1924}
                  max={2099}
                  value={birthYear}
                  onChange={(e) => setBirthYear(Number(e.target.value) || 2000)}
                  className="w-32 border border-[#0F172A] bg-[#F8FAFC] px-3 py-2 font-mono text-sm tabular-nums focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-col items-start gap-6 border-t border-[#E2E8F0] pt-6 sm:flex-row">
                <HanziCanvas
                  char={zodiacResult.animal.char}
                  size={148}
                  mode="animate"
                  gridStyle="mizige"
                  autoAnimate
                />
                <div className="space-y-2">
                  <div className="font-mono text-xs text-[#0F766E]">
                    {zodiacResult.year} · {zodiacResult.element} ({zodiacResult.elementChinese}) ·{' '}
                    {zodiacResult.polarity}
                  </div>
                  <h3 className="font-editorial text-2xl font-medium">
                    Year of the {zodiacResult.animal.animal} ({zodiacResult.animal.char})
                  </h3>
                  <div className="font-mono text-xs text-[#475569]">
                    Pinyin: {zodiacResult.animal.pinyin} · Stem {zodiacResult.stem} · Branch{' '}
                    {zodiacResult.animal.branch}
                  </div>
                  <p className="text-xs leading-relaxed text-[#475569]">
                    {zodiacResult.animal.lore}
                  </p>
                  <p className="text-xs text-[#0F172A]">
                    <span className="text-[#475569]">Traits: </span>
                    {zodiacResult.animal.traits}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenChar(zodiacResult.animal.char)}
                    className="mt-2 inline-block text-xs font-medium text-[#0F766E] hover:underline cursor-pointer"
                  >
                    Inspect stroke order for {zodiacResult.animal.char} →
                  </button>
                </div>
              </div>
            </div>

            {/* Chinese Name Generator */}
            <div className="bg-white p-6 sm:p-10">
              <p className="font-mono text-xs text-[#475569]">Calligraphic Naming Studio</p>
              <h2 className="mt-1 font-editorial text-2xl font-medium">
                Chinese Name Generator
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="eng-name-input" className="text-xs font-semibold text-[#0F172A]">
                    Your Name
                  </label>
                  <input
                    id="eng-name-input"
                    type="text"
                    value={englishName}
                    onChange={(e) => setEnglishName(e.target.value)}
                    placeholder="e.g. Clara, David, Mei..."
                    className="mt-1.5 w-full border border-[#0F172A] bg-[#F8FAFC] px-3 py-2 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#0F172A]">Aesthetic Direction</span>
                  <div className="mt-1.5 grid grid-cols-2 border border-[#E2E8F0]">
                    {(['scholarly', 'nature', 'virtue', 'modern'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setNameStyle(st)}
                        className={`py-1.5 text-xs capitalize cursor-pointer ${
                          nameStyle === st
                            ? 'bg-[#0F172A] text-white'
                            : 'bg-[#F8FAFC] text-[#475569]'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                {generatedNames.map((item) => (
                  <div key={item.fullName} className="flex items-start justify-between gap-4 py-4">
                    <div>
                      <div className="flex items-baseline gap-3">
                        <span className="font-hanzi text-2xl text-[#0F172A]">{item.fullName}</span>
                        <span className="font-mono text-xs text-[#0F766E]">{item.pinyin}</span>
                      </div>
                      <p className="mt-1 text-xs text-[#475569]">{item.rationale}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakMandarin(item.fullName)}
                        aria-label={`Pronounce ${item.fullName}`}
                        className="border border-[#E2E8F0] p-2 hover:border-[#0F172A] cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onPracticeChars(item.fullName)}
                        className="border border-[#0F172A] px-2.5 py-1.5 text-[11px] font-medium hover:bg-[#0F172A] hover:text-white cursor-pointer"
                      >
                        Practice
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
