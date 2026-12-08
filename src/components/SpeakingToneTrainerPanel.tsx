import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Headphones,
  Mic,
  Play,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  MINIMAL_PAIRS,
  SPEAKING_SHADOW_PROMPTS,
  TONE_COMBINATION_MATRIX,
  TONE_SANDHI_RULES,
  type ToneNumber,
} from '../data/speakingToneData';
import {
  evaluateMandarinSpeech,
  getToneContourPath,
  type SpeechEvaluationResult,
} from '../utils/speakingToneLogic';
import { speakMandarin, stopMandarinAudio } from '../utils/speech';

type TrainerSubMode = 'shadowing' | 'tone-pairs' | 'sandhi';

interface BrowserSpeechRecognitionEvent {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [altIndex: number]: { transcript: string };
    };
  };
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((e: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function getSpeechRecognitionCtor(): (new () => BrowserSpeechRecognition) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => BrowserSpeechRecognition;
    webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

function ToneContourSvg({ tone, size = 'md' }: { tone: ToneNumber; size?: 'sm' | 'md' }) {
  const info = getToneContourPath(tone);
  const w = size === 'sm' ? 38 : 48;
  const h = size === 'sm' ? 24 : 32;
  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 48 32"
      aria-label={info.label}
      className="shrink-0"
    >
      {/* 5-level subtle pitch reference guides */}
      <line x1="4" y1="6" x2="44" y2="6" stroke="#E2E8F0" strokeWidth="1" />
      <line x1="4" y1="16" x2="44" y2="16" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="2 2" />
      <line x1="4" y1="26" x2="44" y2="26" stroke="#E2E8F0" strokeWidth="1" />
      {info.isDot ? (
        <circle cx="24" cy="17" r="3.5" fill="#0F766E" />
      ) : (
        <path
          d={info.path}
          fill="none"
          stroke="#0F766E"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

interface SpeakingToneTrainerPanelProps {
  onOpenChar: (char: string) => void;
}

export function SpeakingToneTrainerPanel({ onOpenChar }: SpeakingToneTrainerPanelProps) {
  const [subMode, setSubMode] = useState<TrainerSubMode>('shadowing');

  // ---- Shadowing & Live Microphone State ----
  const [hskFilter, setHskFilter] = useState<number>(0); // 0 = All
  const [promptIndex, setPromptIndex] = useState<number>(0);
  const [showPinyin, setShowPinyin] = useState<boolean>(true);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [micNotice, setMicNotice] = useState<string | null>(null);
  const [spokenTranscript, setSpokenTranscript] = useState<string>('');
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<SpeechEvaluationResult | null>(null);
  const [sessionScores, setSessionScores] = useState<number[]>([]);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const waveCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const playbackAudioRef = useRef<HTMLAudioElement | null>(null);

  // ---- Tone Pairs & Ear Quiz State ----
  const [quizKind, setQuizKind] = useState<'minimal' | 'matrix'>('minimal');
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [quizSide, setQuizSide] = useState<'left' | 'right'>('left');
  const [quizChoice, setQuizChoice] = useState<string | null>(null);
  const [quizCorrectCount, setQuizCorrectCount] = useState<number>(0);
  const [quizTotalCount, setQuizTotalCount] = useState<number>(0);
  const [quizStreak, setQuizStreak] = useState<number>(0);

  const filteredPrompts = useMemo(() => {
    if (hskFilter === 0) return SPEAKING_SHADOW_PROMPTS;
    return SPEAKING_SHADOW_PROMPTS.filter((p) => p.hskLevel === hskFilter);
  }, [hskFilter]);

  const activePrompt = filteredPrompts[promptIndex % filteredPrompts.length] || SPEAKING_SHADOW_PROMPTS[0];

  const speechApiAvailable = useMemo(() => Boolean(getSpeechRecognitionCtor()), []);

  const stopRecordingResources = () => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore already stopped
      }
      recognitionRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (audioCtxRef.current) {
      void audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsRecording(false);
  };

  useEffect(() => {
    if (isRecording) return;
    const canvas = waveCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // Subtle idle tick bars
    ctx.fillStyle = '#E2E8F0';
    for (let x = 10; x < w - 10; x += 12) {
      const barH = 6 + ((x * 7) % 10);
      ctx.fillRect(x, h / 2 - barH / 2, 3, barH);
    }
  }, [isRecording, subMode]);

  useEffect(() => {
    return () => {
      stopRecordingResources();
      stopMandarinAudio();
      if (recordedAudioUrl) URL.revokeObjectURL(recordedAudioUrl);
    };
  }, [recordedAudioUrl]);

  const handleSelectPrompt = (nextIdx: number) => {
    stopRecordingResources();
    stopMandarinAudio();
    setPromptIndex((nextIdx + filteredPrompts.length) % filteredPrompts.length);
    setSpokenTranscript('');
    setEvaluation(null);
    setMicNotice(null);
    if (recordedAudioUrl) {
      URL.revokeObjectURL(recordedAudioUrl);
      setRecordedAudioUrl(null);
    }
  };

  const runEvaluation = (transcript: string) => {
    const result = evaluateMandarinSpeech(activePrompt.targetText, transcript);
    setEvaluation(result);
    if (result.spokenClean.length > 0) {
      setSessionScores((prev) => [...prev.slice(-19), result.overallScore]);
    }
  };

  const drawLiveWaveform = (analyser: AnalyserNode) => {
    const canvas = waveCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const render = () => {
      analyser.getByteFrequencyData(dataArray);
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      const barCount = 36;
      const gap = 3;
      const barWidth = Math.max(2, (width - gap * (barCount - 1)) / barCount);

      for (let i = 0; i < barCount; i++) {
        const binIdx = Math.floor((i / barCount) * (bufferLength * 0.55));
        const val = dataArray[binIdx] / 255;
        const barH = Math.max(4, val * (height - 8));
        const x = i * (barWidth + gap);
        const y = (height - barH) / 2;
        ctx.fillStyle = val > 0.45 ? '#0F766E' : '#94A3B8';
        ctx.fillRect(x, y, barWidth, barH);
      }

      animFrameRef.current = requestAnimationFrame(render);
    };
    render();
  };

  const handleToggleRecording = async () => {
    if (isRecording) {
      stopRecordingResources();
      if (spokenTranscript.trim()) {
        runEvaluation(spokenTranscript);
      }
      return;
    }

    stopMandarinAudio();
    setMicNotice(null);
    setEvaluation(null);
    setSpokenTranscript('');
    if (recordedAudioUrl) {
      URL.revokeObjectURL(recordedAudioUrl);
      setRecordedAudioUrl(null);
    }

    // 1. Start browser audio recording + live waveform visualizer
    let micActive = false;
    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;
        micActive = true;

        // Live waveform visualizer
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          const audioCtx = new AudioCtx();
          audioCtxRef.current = audioCtx;
          const source = audioCtx.createMediaStreamSource(stream);
          const analyser = audioCtx.createAnalyser();
          analyser.fftSize = 128;
          source.connect(analyser);
          drawLiveWaveform(analyser);
        }

        // MediaRecorder for instant playback comparison
        if (typeof MediaRecorder !== 'undefined') {
          audioChunksRef.current = [];
          const recorder = new MediaRecorder(stream);
          recorder.ondataavailable = (ev) => {
            if (ev.data.size > 0) audioChunksRef.current.push(ev.data);
          };
          recorder.onstop = () => {
            if (audioChunksRef.current.length > 0) {
              const blob = new Blob(audioChunksRef.current, { type: recorder.mimeType || 'audio/webm' });
              const url = URL.createObjectURL(blob);
              setRecordedAudioUrl(url);
            }
          };
          recorder.start();
          mediaRecorderRef.current = recorder;
        }
      } catch {
        setMicNotice(
          'Microphone permission was denied or unavailable. You can still listen to native audio and test tone alignment with the Mandarin transcript box below.'
        );
      }
    } else {
      setMicNotice(
        'This browser does not expose microphone recording. Use the native audio controls and manual transcript checker below.'
      );
    }

    // 2. Start Web Speech API zh-CN recognition when supported
    const RecognitionCtor = getSpeechRecognitionCtor();
    if (RecognitionCtor) {
      try {
        const recognition = new RecognitionCtor();
        recognition.lang = 'zh-CN';
        recognition.continuous = true;
        recognition.interimResults = true;
        let latestTranscript = '';

        recognition.onresult = (event) => {
          let full = '';
          for (let i = 0; i < event.results.length; i++) {
            full += event.results[i][0]?.transcript ?? '';
          }
          latestTranscript = full;
          setSpokenTranscript(full);
        };

        recognition.onerror = (ev) => {
          if (ev.error === 'not-allowed') {
            setMicNotice('Microphone access blocked. Allow microphone permission in your browser to use live speech evaluation.');
          }
        };

        recognition.onend = () => {
          if (latestTranscript.trim()) {
            runEvaluation(latestTranscript);
          }
        };

        recognition.start();
        recognitionRef.current = recognition;
        setIsRecording(true);
      } catch {
        if (micActive) {
          setIsRecording(true);
          setMicNotice('Recording your voice for playback. Browser speech-to-text is unavailable here, so compare by ear or paste dictated text below.');
        }
      }
    } else if (micActive) {
      setIsRecording(true);
      setMicNotice('Recording your voice for self-comparison. Live Mandarin speech-to-text requires Chrome/Edge; you can also test tone alignment manually below.');
    }
  };

  // ---- Tone Ear Quiz helpers ----
  const activeMinimalPair = MINIMAL_PAIRS[quizIdx % MINIMAL_PAIRS.length];
  const activeMatrixItem = TONE_COMBINATION_MATRIX[quizIdx % TONE_COMBINATION_MATRIX.length];

  const matrixOptions = useMemo(() => {
    const target = activeMatrixItem.patternLabel;
    const pool = TONE_COMBINATION_MATRIX.map((t) => t.patternLabel).filter((p) => p !== target);
    const seed = (quizIdx * 7 + 3) % pool.length;
    const picks = [target, pool[seed], pool[(seed + 5) % pool.length], pool[(seed + 11) % pool.length]];
    return picks.sort();
  }, [activeMatrixItem, quizIdx]);

  const handlePlayEarQuizAudio = () => {
    if (quizKind === 'minimal') {
      const targetWord = quizSide === 'left' ? activeMinimalPair.left.word : activeMinimalPair.right.word;
      void speakMandarin(targetWord, 0.85);
    } else {
      void speakMandarin(activeMatrixItem.word, 0.85);
    }
  };

  const handleAnswerEarQuiz = (choice: string) => {
    if (quizChoice !== null) return;
    setQuizChoice(choice);
    const correctAnswer =
      quizKind === 'minimal' ? quizSide : activeMatrixItem.patternLabel;
    const isCorrect = choice === correctAnswer;
    setQuizTotalCount((c) => c + 1);
    if (isCorrect) {
      setQuizCorrectCount((c) => c + 1);
      setQuizStreak((s) => s + 1);
    } else {
      setQuizStreak(0);
    }
  };

  const handleNextEarQuiz = () => {
    const next = quizIdx + 1;
    setQuizIdx(next);
    setQuizSide((next * 3 + 1) % 2 === 0 ? 'left' : 'right');
    setQuizChoice(null);
  };

  const avgSessionScore =
    sessionScores.length > 0
      ? Math.round(sessionScores.reduce((a, b) => a + b, 0) / sessionScores.length)
      : null;

  return (
    <div className="bg-white text-[#0F172A]">
      {/* Top Sub-Mode Switcher & Live Stats */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-[#F8FAFC] px-6 py-4 sm:flex-row sm:items-center sm:px-8">
        <div
          role="tablist"
          aria-label="Speaking & Tone Trainer modes"
          className="flex flex-wrap items-center gap-1.5"
        >
          {(
            [
              { id: 'shadowing', label: 'Mic Shadowing & Speech Check' },
              { id: 'tone-pairs', label: 'Tone Pairs & Ear Quiz' },
              { id: 'sandhi', label: 'Tone Sandhi Rules' },
            ] as { id: TrainerSubMode; label: string }[]
          ).map((tab) => {
            const active = subMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`speaking-mode-${tab.id}`}
                onClick={() => {
                  stopRecordingResources();
                  stopMandarinAudio();
                  setSubMode(tab.id);
                }}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F172A] text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-5 font-mono text-xs text-slate-600 tabular-nums">
          <span>
            Speech Avg:{' '}
            <strong className="text-[#0F766E]">
              {avgSessionScore !== null ? `${avgSessionScore}%` : '—'}
            </strong>
          </span>
          <span>
            Tone Quiz:{' '}
            <strong className="text-[#0F172A]">
              {quizCorrectCount}/{quizTotalCount}
            </strong>
          </span>
        </div>
      </div>

      {/* ============================================================
          MODE 1: LIVE MICROPHONE SHADOWING & SPEECH CHECK
         ============================================================ */}
      {subMode === 'shadowing' && (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Stage (8 cols) */}
          <div className="p-6 sm:p-8 lg:col-span-8 lg:border-r lg:border-slate-200">
            {/* Level Filter & Prompt Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {[0, 1, 2, 3, 4, 5].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      setHskFilter(lvl);
                      setPromptIndex(0);
                      setEvaluation(null);
                      setSpokenTranscript('');
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                      hskFilter === lvl
                        ? 'bg-[#0F766E] text-white'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-400'
                    }`}
                  >
                    {lvl === 0 ? 'All HSK' : `HSK ${lvl}`}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowPinyin((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-slate-400 cursor-pointer"
                >
                  {showPinyin ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  {showPinyin ? 'Pinyin: On' : 'Pinyin: Hidden'}
                </button>
              </div>
            </div>

            {/* Target Sentence Card */}
            <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#0F766E]">
                <span>
                  HSK {activePrompt.hskLevel} · {activePrompt.category}
                </span>
                <span className="text-slate-500 tabular-nums">
                  Prompt {(promptIndex % filteredPrompts.length) + 1} of {filteredPrompts.length}
                </span>
              </div>

              {activePrompt.promptQuestion && (
                <div className="mt-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-slate-500">
                      EXAMINER QUESTION
                    </span>
                    <button
                      type="button"
                      onClick={() => void speakMandarin(activePrompt.promptQuestion!, 0.9)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5" /> Hear Question
                    </button>
                  </div>
                  <p className="mt-1 font-hanzi text-base font-medium text-[#0F172A]">
                    {activePrompt.promptQuestion}
                  </p>
                  {showPinyin && activePrompt.promptQuestionPinyin && (
                    <p className="mt-0.5 font-mono text-xs text-slate-500">
                      {activePrompt.promptQuestionPinyin}
                    </p>
                  )}
                </div>
              )}

              <div className="mt-4">
                <p
                  data-testid="speaking-target-text"
                  className="font-hanzi text-2xl leading-relaxed font-medium text-[#0F172A] sm:text-3xl"
                >
                  {activePrompt.targetText}
                </p>
                {showPinyin && (
                  <p className="mt-2 font-mono text-sm leading-relaxed text-[#0F766E]">
                    {activePrompt.pinyin}
                  </p>
                )}
                <p className="mt-2 text-sm text-slate-600">{activePrompt.english}</p>
                <p className="mt-3 border-t border-slate-200 pt-2.5 text-xs text-slate-500">
                  <strong className="text-slate-700">Focus:</strong> {activePrompt.focusPoint}
                </p>
              </div>

              {/* Native Reference Audio Controls */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => void speakMandarin(activePrompt.targetText, 0.95)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F766E] cursor-pointer transition-colors"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Listen Native
                </button>
                <button
                  type="button"
                  onClick={() => void speakMandarin(activePrompt.targetText, 0.7)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#0F766E] cursor-pointer"
                >
                  Slow 0.7×
                </button>
              </div>
            </div>

            {/* Live Microphone Recorder & Waveform Deck */}
            <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-editorial text-sm font-bold text-[#0F172A]">
                    Microphone Practice &amp; Tone Alignment
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {speechApiAvailable
                      ? 'Record your voice and get instant character + tone-accuracy feedback.'
                      : 'Record your voice to compare by ear, or type/dictate Mandarin below to check tone alignment.'}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    data-testid="mic-record-btn"
                    onClick={() => void handleToggleRecording()}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      isRecording
                        ? 'bg-rose-600 text-white hover:bg-rose-700'
                        : 'bg-[#0F766E] text-white hover:bg-[#115E59]'
                    }`}
                  >
                    {isRecording ? (
                      <>
                        <Square className="h-3.5 w-3.5" /> Stop &amp; Grade
                      </>
                    ) : (
                      <>
                        <Mic className="h-3.5 w-3.5" /> Start Speaking
                      </>
                    )}
                  </button>

                  {recordedAudioUrl && !isRecording && (
                    <button
                      type="button"
                      onClick={() => {
                        if (playbackAudioRef.current) {
                          playbackAudioRef.current.currentTime = 0;
                          void playbackAudioRef.current.play();
                        }
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F172A] hover:border-[#0F766E] cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5 text-[#0F766E]" /> Play My Voice
                    </button>
                  )}
                </div>
              </div>

              {recordedAudioUrl && (
                <audio ref={playbackAudioRef} src={recordedAudioUrl} className="hidden" />
              )}

              {/* Live Audio Energy Bar Canvas */}
              <div className="mt-4 flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-2.5">
                <canvas
                  ref={waveCanvasRef}
                  width={360}
                  height={40}
                  className="h-10 w-full max-w-[360px]"
                  aria-label="Live microphone waveform"
                />
                <span className="shrink-0 font-mono text-[11px] text-slate-500">
                  {isRecording ? 'Listening (zh-CN)...' : recordedAudioUrl ? 'Recording saved' : 'Ready'}
                </span>
              </div>

              {micNotice && (
                <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                  {micNotice}
                </p>
              )}

              {/* Recognized / Manual Transcript Input for Instant Tone Check */}
              <div className="mt-4">
                <label
                  htmlFor="spoken-transcript-input"
                  className="block text-xs font-medium text-slate-600"
                >
                  Recognized Mandarin Speech (or type/dictate to test tone &amp; syllable diff):
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    id="spoken-transcript-input"
                    data-testid="spoken-transcript-input"
                    type="text"
                    value={spokenTranscript}
                    onChange={(e) => setSpokenTranscript(e.target.value)}
                    placeholder="Speak into microphone or paste/type Mandarin here..."
                    className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-hanzi text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                  />
                  <button
                    type="button"
                    data-testid="evaluate-speech-btn"
                    disabled={!spokenTranscript.trim()}
                    onClick={() => runEvaluation(spokenTranscript)}
                    className="rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F766E] disabled:cursor-not-allowed disabled:bg-slate-300 cursor-pointer whitespace-nowrap"
                  >
                    Check Tone Diff
                  </button>
                </div>
              </div>

              {/* Speech Evaluation Diff Report */}
              {evaluation && (
                <div
                  data-testid="speech-evaluation-card"
                  className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
                >
                  <div className="grid grid-cols-3 gap-4 border-b border-slate-200 pb-4">
                    <div>
                      <div className="text-[11px] text-slate-500">Overall Score</div>
                      <div className="mt-0.5 font-mono text-2xl font-bold text-[#0F766E] tabular-nums">
                        {evaluation.overallScore}%
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500">Tone Accuracy</div>
                      <div className="mt-0.5 font-mono text-2xl font-bold text-[#0F172A] tabular-nums">
                        {evaluation.toneAccuracyPct}%
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500">Tone Slips / Missed</div>
                      <div className="mt-0.5 font-mono text-lg font-bold text-[#0F172A] tabular-nums">
                        {evaluation.toneMismatchCount} / {evaluation.missedCount}
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-700">
                    {evaluation.coachingTip}
                  </p>

                  {/* Character-by-character Tone Diff Strip */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {evaluation.tokens.map((tok, idx) => {
                      const cls =
                        tok.status === 'exact'
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                          : tok.status === 'tone-mismatch'
                            ? 'border-amber-300 bg-amber-50 text-amber-950'
                            : 'border-rose-200 bg-rose-50 text-rose-900';
                      return (
                        <button
                          key={`${tok.targetChar}-${idx}`}
                          type="button"
                          onClick={() => onOpenChar(tok.targetChar)}
                          title={
                            tok.status === 'tone-mismatch'
                              ? `Target: ${tok.targetPinyin}, Heard: ${tok.spokenPinyin}`
                              : `Inspect ${tok.targetChar} in dictionary`
                          }
                          className={`flex flex-col items-center rounded-lg border px-2.5 py-1.5 cursor-pointer transition-colors hover:border-[#0F172A] ${cls}`}
                        >
                          <span className="font-hanzi text-lg font-medium">{tok.targetChar}</span>
                          <span className="font-mono text-[10px]">{tok.targetPinyin}</span>
                          {tok.status === 'tone-mismatch' && tok.spokenPinyin && (
                            <span className="font-mono text-[9px] font-semibold text-amber-800">
                              ≠ {tok.spokenPinyin}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Prompt Prev/Next Bar */}
            <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => handleSelectPrompt(promptIndex - 1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-50 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" /> Previous Prompt
              </button>
              <button
                type="button"
                onClick={() => handleSelectPrompt(promptIndex + 1)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F766E] cursor-pointer"
              >
                Next Prompt <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Prompt Queue Rail (4 cols) */}
          <aside className="bg-[#F8FAFC] p-5 sm:p-6 lg:col-span-4">
            <h3 className="font-editorial text-sm font-bold text-[#0F172A]">
              Shadowing &amp; HSKK Queue ({filteredPrompts.length})
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Select any HSK 1–5 prompt to listen, shadow, and test your spoken accuracy.
            </p>
            <div className="mt-4 max-h-[560px] space-y-2 overflow-y-auto pr-1">
              {filteredPrompts.map((p, idx) => {
                const active = p.id === activePrompt.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSelectPrompt(idx)}
                    className={`w-full rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#0F766E]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className={active ? 'text-[#2DD4BF]' : 'text-[#0F766E]'}>
                        HSK {p.hskLevel} · {p.category}
                      </span>
                      <span className={active ? 'text-slate-400' : 'text-slate-400'}>
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 font-hanzi text-sm font-medium">
                      {p.targetText}
                    </p>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}

      {/* ============================================================
          MODE 2: TONE PAIRS MATRIX, MINIMAL PAIRS & EAR QUIZ
         ============================================================ */}
      {subMode === 'tone-pairs' && (
        <div className="space-y-8 p-6 sm:p-8">
          {/* Interactive Blind Tone Ear-Quiz */}
          <div className="rounded-xl border border-slate-200 bg-[#0F172A] p-6 text-white">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-xs text-[#2DD4BF]">
                  ACTIVE EAR TRAINING · STREAK {quizStreak}
                </p>
                <h2 className="mt-1 font-editorial text-xl font-bold">
                  Blind Tone &amp; Minimal-Pair Ear Quiz
                </h2>
              </div>
              <div className="flex items-center gap-1.5 rounded-lg bg-slate-800 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setQuizKind('minimal');
                    setQuizChoice(null);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    quizKind === 'minimal' ? 'bg-[#0F766E] text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Minimal Pairs (16)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuizKind('matrix');
                    setQuizChoice(null);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    quizKind === 'matrix' ? 'bg-[#0F766E] text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  20 Tone Patterns
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-testid="ear-quiz-play-btn"
                onClick={handlePlayEarQuizAudio}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#14B8A6] hover:text-[#0F172A] cursor-pointer transition-colors"
              >
                <Headphones className="h-4 w-4" /> Play Mystery Audio
              </button>
              <span className="text-xs text-slate-300">
                {quizKind === 'minimal'
                  ? `Focus: ${activeMinimalPair.focus} — listen and pick which word was spoken.`
                  : 'Listen carefully and identify the two-syllable tone combination.'}
              </span>
            </div>

            {quizKind === 'minimal' ? (
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(['left', 'right'] as const).map((side) => {
                  const item = activeMinimalPair[side];
                  const selected = quizChoice === side;
                  const isCorrect = quizChoice !== null && quizSide === side;
                  const isWrong = selected && quizSide !== side;
                  return (
                    <button
                      key={side}
                      type="button"
                      data-testid={`ear-quiz-opt-${side}`}
                      onClick={() => handleAnswerEarQuiz(side)}
                      className={`flex items-center justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                        isCorrect
                          ? 'border-emerald-400 bg-emerald-950/60 text-white'
                          : isWrong
                            ? 'border-rose-400 bg-rose-950/60 text-white'
                            : 'border-slate-700 bg-slate-800/70 text-white hover:border-[#2DD4BF]'
                      }`}
                    >
                      <div>
                        <div className="font-hanzi text-2xl font-medium">{item.word}</div>
                        <div className="mt-0.5 font-mono text-xs text-[#2DD4BF]">{item.pinyin}</div>
                        <div className="mt-0.5 text-xs text-slate-300">{item.meaning}</div>
                      </div>
                      {isCorrect && <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />}
                      {isWrong && <XCircle className="h-5 w-5 text-rose-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {matrixOptions.map((opt) => {
                  const isCorrect = quizChoice !== null && opt === activeMatrixItem.patternLabel;
                  const isWrong = quizChoice === opt && opt !== activeMatrixItem.patternLabel;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleAnswerEarQuiz(opt)}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 font-mono text-sm font-semibold cursor-pointer transition-colors ${
                        isCorrect
                          ? 'border-emerald-400 bg-emerald-950/60 text-white'
                          : isWrong
                            ? 'border-rose-400 bg-rose-950/60 text-white'
                            : 'border-slate-700 bg-slate-800/70 text-white hover:border-[#2DD4BF]'
                      }`}
                    >
                      <span>Tone {opt}</span>
                      {isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                      {isWrong && <XCircle className="h-4 w-4 text-rose-400" />}
                    </button>
                  );
                })}
              </div>
            )}

            {quizChoice !== null && (
              <div className="mt-4 flex flex-col justify-between gap-3 border-t border-slate-800 pt-4 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-200">
                  {quizKind === 'minimal'
                    ? activeMinimalPair.tip
                    : `Answer: ${activeMatrixItem.word} (${activeMatrixItem.pinyin} · ${activeMatrixItem.meaning}) — Pattern ${activeMatrixItem.patternLabel}.`}
                </p>
                <button
                  type="button"
                  onClick={handleNextEarQuiz}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#2DD4BF] cursor-pointer whitespace-nowrap"
                >
                  Next Ear Challenge <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* 20 Canonical Two-Syllable Tone Matrix */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="font-editorial text-lg font-bold text-[#0F172A]">
                  All 20 Mandarin Two-Syllable Tone Combinations
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Click any tone pair card to hear native pronunciation and study its 5-level Chao pitch contours.
                </p>
              </div>
              <span className="font-mono text-xs text-slate-500">Chao 5-Level Scale (1–5)</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
              {TONE_COMBINATION_MATRIX.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => void speakMandarin(item.word, 0.85)}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-left transition-colors hover:border-[#0F766E] hover:bg-white cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[11px] font-semibold text-[#0F766E] tabular-nums">
                      {item.patternLabel}
                    </span>
                    <Volume2 className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#0F766E]" />
                  </div>
                  <div className="mt-2 flex items-center gap-1">
                    <ToneContourSvg tone={item.tones[0]} size="sm" />
                    <ToneContourSvg tone={item.tones[1]} size="sm" />
                  </div>
                  <div className="mt-2">
                    <div className="font-hanzi text-lg font-medium text-[#0F172A]">{item.word}</div>
                    <div className="font-mono text-[11px] text-slate-600">{item.pinyin}</div>
                    <div className="truncate text-[11px] text-slate-500">{item.meaning}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 16 High-Confusion Minimal Pairs Reference */}
          <div>
            <h3 className="font-editorial text-lg font-bold text-[#0F172A]">
              16 High-Confusion Tone &amp; Sound Minimal Pairs
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Tap either side to hear the contrast directly (e.g. 买 vs 卖, 睡觉 vs 水饺, 练习 vs 联系).
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {MINIMAL_PAIRS.map((pair) => (
                <div
                  key={pair.id}
                  className="rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
                    <span className="font-semibold text-[#0F766E]">{pair.focus}</span>
                    <span>HSK {pair.hskLevel}</span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    {[pair.left, pair.right].map((side) => (
                      <button
                        key={side.word}
                        type="button"
                        onClick={() => void speakMandarin(side.word, 0.85)}
                        className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 text-left transition-colors hover:border-[#0F766E] hover:bg-white cursor-pointer"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-hanzi text-xl font-medium text-[#0F172A]">
                            {side.word}
                          </span>
                          <Volume2 className="h-3.5 w-3.5 text-[#0F766E]" />
                        </div>
                        <div className="mt-0.5 font-mono text-xs text-[#0F766E]">{side.pinyin}</div>
                        <div className="text-xs text-slate-600">{side.meaning}</div>
                      </button>
                    ))}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">{pair.tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          MODE 3: TONE SANDHI RULES (变调规则)
         ============================================================ */}
      {subMode === 'sandhi' && (
        <div className="space-y-6 p-6 sm:p-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#0F766E]">MANDATORY SPOKEN TONE SHIFTS</p>
            <h2 className="mt-1 font-editorial text-xl font-bold text-[#0F172A]">
              Essential Mandarin Tone Sandhi Rules (变调)
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Dictionaries write citation tones, but fluent speakers always apply these three tone
              shifts in real conversation. Click any example to hear the natural spoken contour.
            </p>
          </div>

          <div className="space-y-5">
            {TONE_SANDHI_RULES.map((rule) => (
              <div
                key={rule.id}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-base font-bold text-[#0F172A]">
                    {rule.title}
                  </h3>
                  <span className="font-hanzi text-sm text-[#0F766E]">{rule.chineseTitle}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{rule.ruleSummary}</p>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {rule.examples.map((ex) => (
                    <button
                      key={ex.word}
                      type="button"
                      onClick={() => void speakMandarin(ex.word, 0.85)}
                      className="rounded-lg border border-slate-200 bg-white p-3.5 text-left transition-colors hover:border-[#0F766E] cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-hanzi text-xl font-medium text-[#0F172A]">
                          {ex.word}
                        </span>
                        <Volume2 className="h-3.5 w-3.5 text-[#0F766E]" />
                      </div>
                      <div className="mt-1.5 font-mono text-[11px] text-slate-400">
                        Written: {ex.writtenPinyin}
                      </div>
                      <div className="font-mono text-xs font-semibold text-[#0F766E]">
                        Spoken: {ex.spokenPinyin}
                      </div>
                      <div className="mt-1 text-xs text-slate-600">{ex.meaning}</div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setSubMode('shadowing')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Practice in Microphone Shadowing
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
