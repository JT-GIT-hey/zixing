import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CurriculumView, type CurriculumSubTab } from './components/CurriculumView';
import { DictionaryView, type DictionarySubTab } from './components/DictionaryView';
import { Footer } from './components/Footer';
import { Header, type AppView } from './components/Header';
import { HomeView } from './components/HomeView';
import { Hsk30MockExamView } from './components/Hsk30MockExamView';
import { LanguageStudioView, type StudioSubTab } from './components/LanguageStudioView';
import { PracticeView, type PracticeSubTab } from './components/PracticeView';
import { WorksheetsView, type WorksheetsSubTab } from './components/WorksheetsView';
import type { Hsk30Level } from './data/hsk30MockTypes';
import {
  buildAppPath,
  parseAppRoute,
  type SrsRecord,
} from './utils/hanziLogic';
import { loadFullHanziDict, loadFullHskVocab } from './utils/datasetLoader';
import {
  clearSpeechError,
  getSpeechState,
  subscribeSpeechState,
  type SpeechState,
} from './utils/speech';

const STORAGE_SAVED_KEY = 'hanzistroke_saved_vocab_v1';
const STORAGE_SRS_KEY = 'hanzistroke_srs_map_v1';
const DEFAULT_SAVED_CHARS = ['永', '汉', '清', '国', '爱', '学'];

function loadSavedChars(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_SAVED_KEY);
    if (!raw) return DEFAULT_SAVED_CHARS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_SAVED_CHARS;
  } catch {
    return DEFAULT_SAVED_CHARS;
  }
}

function loadSrsMap(): Record<string, SrsRecord> {
  try {
    const raw = localStorage.getItem(STORAGE_SRS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function getInitialRoute() {
  if (typeof window === 'undefined') return parseAppRoute('/');
  return parseAppRoute(window.location.pathname);
}

function parseMockLevel(subTab?: string): Hsk30Level {
  if (subTab === 'hsk-2' || subTab === '2') return 2;
  if (subTab === 'hsk-3' || subTab === '3') return 3;
  return 1;
}

export default function App() {
  const initialRoute = getInitialRoute();

  const [activeView, setActiveView] = useState<AppView>(initialRoute.view);
  const [selectedChar, setSelectedChar] = useState<string>('清');
  const [selectedWord, setSelectedWord] = useState<string | null>(null);

  const [dictSubTab, setDictSubTab] = useState<DictionarySubTab>(
    initialRoute.view === 'dictionary' && initialRoute.subTab
      ? (initialRoute.subTab as DictionarySubTab)
      : 'lookup'
  );
  const [practiceSubTab, setPracticeSubTab] = useState<PracticeSubTab>(
    initialRoute.view === 'practice' && initialRoute.subTab
      ? (initialRoute.subTab as PracticeSubTab)
      : 'drill'
  );
  const [worksheetsSubTab, setWorksheetsSubTab] = useState<WorksheetsSubTab>(
    initialRoute.view === 'worksheets' && initialRoute.subTab
      ? (initialRoute.subTab as WorksheetsSubTab)
      : 'generator'
  );
  const [worksheetSheetMode, setWorksheetSheetMode] = useState<'characters' | 'blank-paper'>(
    initialRoute.worksheetMode ?? 'characters'
  );
  const [curriculumSubTab, setCurriculumSubTab] = useState<CurriculumSubTab>(
    initialRoute.view === 'curriculum' && initialRoute.subTab
      ? (initialRoute.subTab as CurriculumSubTab)
      : 'hsk'
  );
  const [studioSubTab, setStudioSubTab] = useState<StudioSubTab>(
    initialRoute.view === 'studio' && initialRoute.subTab
      ? (initialRoute.subTab as StudioSubTab)
      : 'idioms'
  );
  const [mockLevel, setMockLevel] = useState<Hsk30Level>(
    initialRoute.view === 'mock-tests' ? parseMockLevel(initialRoute.subTab) : 1
  );

  const [practiceQueue, setPracticeQueue] = useState<string>('永汉清国爱学写字');
  const [passageText, setPassageText] = useState<string>('');
  const [worksheetInput, setWorksheetInput] = useState<string>('永汉清国爱学习写');
  const [selectedHskLevel, setSelectedHskLevel] = useState<number>(1);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('hsk-standard-course');

  const [savedChars, setSavedChars] = useState<string[]>(loadSavedChars);
  const [srsMap, setSrsMap] = useState<Record<string, SrsRecord>>(loadSrsMap);
  const [speechState, setSpeechState] = useState<SpeechState>(getSpeechState);

  useEffect(() => subscribeSpeechState(setSpeechState), []);

  useEffect(() => {
    void loadFullHanziDict().catch(() => {});
    void loadFullHskVocab().catch(() => {});
  }, []);

  // Keep browser URL in sync with active view / sub-tab / worksheet mode
  useEffect(() => {
    const activeSubTab =
      activeView === 'dictionary'
        ? dictSubTab
        : activeView === 'practice'
          ? practiceSubTab
          : activeView === 'worksheets'
            ? worksheetsSubTab
            : activeView === 'curriculum'
              ? curriculumSubTab
              : activeView === 'studio'
                ? studioSubTab
                : activeView === 'mock-tests'
                  ? `hsk-${mockLevel}`
                  : undefined;
    const nextPath = buildAppPath(activeView, activeSubTab, worksheetSheetMode);
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
  }, [
    activeView,
    dictSubTab,
    practiceSubTab,
    worksheetsSubTab,
    worksheetSheetMode,
    curriculumSubTab,
    studioSubTab,
    mockLevel,
  ]);

  // Support browser Back/Forward across dedicated tool URLs
  useEffect(() => {
    const onPopState = () => {
      const parsed = parseAppRoute(window.location.pathname);
      setActiveView(parsed.view);
      if (parsed.view === 'dictionary' && parsed.subTab) {
        setDictSubTab(parsed.subTab as DictionarySubTab);
      } else if (parsed.view === 'practice' && parsed.subTab) {
        setPracticeSubTab(parsed.subTab as PracticeSubTab);
      } else if (parsed.view === 'worksheets') {
        if (parsed.subTab) setWorksheetsSubTab(parsed.subTab as WorksheetsSubTab);
        setWorksheetSheetMode(parsed.worksheetMode ?? 'characters');
      } else if (parsed.view === 'curriculum' && parsed.subTab) {
        setCurriculumSubTab(parsed.subTab as CurriculumSubTab);
      } else if (parsed.view === 'studio' && parsed.subTab) {
        setStudioSubTab(parsed.subTab as StudioSubTab);
      } else if (parsed.view === 'mock-tests') {
        setMockLevel(parseMockLevel(parsed.subTab));
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedChars));
    } catch {
      // ignore quota errors
    }
  }, [savedChars]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SRS_KEY, JSON.stringify(srsMap));
    } catch {
      // ignore quota errors
    }
  }, [srsMap]);

  const handleNavigate = (view: AppView, subTab?: string) => {
    setActiveView(view);
    if (view === 'dictionary' && subTab) setDictSubTab(subTab as DictionarySubTab);
    if (view === 'practice' && subTab) setPracticeSubTab(subTab as PracticeSubTab);
    if (view === 'worksheets' && subTab) {
      if (subTab === 'blank-paper') {
        setWorksheetsSubTab('generator');
        setWorksheetSheetMode('blank-paper');
      } else {
        setWorksheetsSubTab(subTab as WorksheetsSubTab);
        if (subTab === 'generator') setWorksheetSheetMode('characters');
      }
    }
    if (view === 'curriculum' && subTab) {
      const normalized = subTab === 'vocab' ? 'vault' : subTab;
      setCurriculumSubTab(normalized as CurriculumSubTab);
    }
    if (view === 'studio' && subTab) {
      setStudioSubTab(subTab as StudioSubTab);
    }
    if (view === 'mock-tests' && subTab) {
      setMockLevel(parseMockLevel(subTab));
    }
  };

  const handleOpenChar = (char: string) => {
    setSelectedChar(char);
    setSelectedWord(null);
    setDictSubTab('lookup');
    setActiveView('dictionary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenWord = (word: string) => {
    const firstChar = Array.from(word).find((ch) => /[\u4e00-\u9fff]/.test(ch));
    if (firstChar) setSelectedChar(firstChar);
    setSelectedWord(word);
    setDictSubTab('lookup');
    setActiveView('dictionary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartPracticeWithChars = (chars: string) => {
    if (chars.trim()) setPracticeQueue(chars);
    setPracticeSubTab('drill');
    setActiveView('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePracticePassage = (text: string) => {
    if (text.trim()) setPassageText(text);
    setPracticeSubTab('sentence');
    setActiveView('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGenerateWorksheetWithChars = (chars: string) => {
    if (chars.trim()) setWorksheetInput(chars);
    setWorksheetsSubTab('generator');
    setWorksheetSheetMode('characters');
    setActiveView('worksheets');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCourse = (seriesId: string) => {
    setSelectedCourseId(seriesId);
    setCurriculumSubTab('courses');
    setActiveView('curriculum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenHskLevel = (level: number) => {
    setSelectedHskLevel(level);
    setCurriculumSubTab('hsk');
    setActiveView('curriculum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSave = (char: string) => {
    setSavedChars((prev) =>
      prev.includes(char) ? prev.filter((c) => c !== char) : [char, ...prev]
    );
  };

  const handleAddSavedChars = (chars: string[]) => {
    setSavedChars((prev) => Array.from(new Set([...chars, ...prev])));
  };

  const handleUpdateSrs = (record: SrsRecord) => {
    setSrsMap((prev) => ({ ...prev, [record.char]: record }));
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#F4F5F4] text-[#101418]">
      <Header
        activeView={activeView}
        onNavigate={(view) => handleNavigate(view)}
        transparentAtTop={activeView === 'overview'}
      />

      <main className="flex-1">
        {activeView === 'overview' && (
          <HomeView
            onOpenChar={handleOpenChar}
            onOpenWord={handleOpenWord}
            onNavigate={handleNavigate}
            onStartPracticeWithChars={handleStartPracticeWithChars}
            onGenerateWorksheetWithChars={handleGenerateWorksheetWithChars}
            onOpenCourse={handleOpenCourse}
            onOpenHskLevel={handleOpenHskLevel}
            savedCount={savedChars.length}
            srsReviewedCount={Object.keys(srsMap).length}
          />
        )}

        {activeView !== 'overview' && (
          <div className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <div className="overflow-hidden border border-[#DCE0DD] bg-white">
              {activeView === 'dictionary' && (
                <DictionaryView
                  selectedChar={selectedChar}
                  onSelectChar={setSelectedChar}
                  selectedWord={selectedWord}
                  onSelectWord={setSelectedWord}
                  subTab={dictSubTab}
                  onSubTabChange={setDictSubTab}
                  savedChars={savedChars}
                  onToggleSave={handleToggleSave}
                  onPracticeChars={handleStartPracticeWithChars}
                  onPracticePassage={handlePracticePassage}
                  onWorksheetChars={handleGenerateWorksheetWithChars}
                />
              )}

              {activeView === 'studio' && (
                <LanguageStudioView
                  subTab={studioSubTab}
                  onSubTabChange={setStudioSubTab}
                  onOpenChar={handleOpenChar}
                  onOpenRadicals={() => handleNavigate('dictionary', 'radicals')}
                  onPracticePassage={handlePracticePassage}
                />
              )}

          {activeView === 'practice' && (
            <PracticeView
              subTab={practiceSubTab}
              onSubTabChange={setPracticeSubTab}
              practiceQueue={practiceQueue}
              onPracticeQueueChange={setPracticeQueue}
              passageText={passageText}
              savedChars={savedChars}
              srsMap={srsMap}
              onUpdateSrs={handleUpdateSrs}
              onOpenChar={handleOpenChar}
            />
          )}

          {activeView === 'worksheets' && (
            <WorksheetsView
              subTab={worksheetsSubTab}
              onSubTabChange={setWorksheetsSubTab}
              worksheetInput={worksheetInput}
              onWorksheetInputChange={setWorksheetInput}
              sheetMode={worksheetSheetMode}
              onSheetModeChange={setWorksheetSheetMode}
              savedChars={savedChars}
              onOpenChar={handleOpenChar}
              onPracticeChars={handleStartPracticeWithChars}
            />
          )}

          {activeView === 'curriculum' && (
            <CurriculumView
              subTab={curriculumSubTab}
              onSubTabChange={setCurriculumSubTab}
              selectedHskLevel={selectedHskLevel}
              onSelectHskLevel={setSelectedHskLevel}
              selectedCourseId={selectedCourseId}
              onSelectCourseId={setSelectedCourseId}
              savedChars={savedChars}
              srsMap={srsMap}
              onToggleSave={handleToggleSave}
              onAddSavedChars={handleAddSavedChars}
              onOpenChar={handleOpenChar}
              onPracticeChars={handleStartPracticeWithChars}
              onPracticePassage={handlePracticePassage}
              onWorksheetChars={handleGenerateWorksheetWithChars}
            />
          )}

          {activeView === 'mock-tests' && (
            <Hsk30MockExamView
              selectedLevel={mockLevel}
              onSelectLevel={setMockLevel}
              onOpenChar={handleOpenChar}
            />
          )}
            </div>
          </div>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      {speechState.errorMessage && (
        <div
          role="alert"
          className="no-print fixed right-4 bottom-4 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs text-[#0F172A] shadow-lg"
        >
          <div className="flex-1">
            <div className="font-mono text-[11px] font-medium text-[#0F766E]">
              Audio Notice
            </div>
            <p className="mt-0.5 leading-relaxed text-slate-700">{speechState.errorMessage}</p>
          </div>
          <button
            type="button"
            onClick={clearSpeechError}
            aria-label="Dismiss audio notice"
            className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-[#0F172A] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
