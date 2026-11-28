import { useEffect, useImperativeHandle, useRef, useState, forwardRef } from 'react';
import HanziWriter from 'hanzi-writer';

export type GridStyle = 'mizige' | 'tianzige' | 'huigongge' | 'blank';

export interface HanziCanvasHandle {
  animate: () => void;
  startQuiz: () => void;
  showHint: () => void;
  showOutline: () => void;
  hideOutline: () => void;
}

interface HanziCanvasProps {
  char: string;
  size?: number;
  mode?: 'animate' | 'quiz' | 'static';
  gridStyle?: GridStyle;
  gridColor?: string;
  showOutline?: boolean;
  highlightRadical?: boolean;
  speed?: number;
  autoAnimate?: boolean;
  onStrokeComplete?: (data: { strokeNum: number; totalMistakes: number }) => void;
  onQuizComplete?: (data: { totalMistakes: number }) => void;
  onDataLoaded?: (strokeCount: number) => void;
  className?: string;
  testId?: string;
}

export function GridOverlaySvg({
  style,
  color = '#CBD5E1',
}: {
  style: GridStyle;
  color?: string;
}) {
  if (style === 'blank') return null;

  return (
    <svg
      viewBox="0 0 100 100"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      {/* Crosshairs for Tian Zi Ge & Mi Zi Ge */}
      {(style === 'tianzige' || style === 'mizige') && (
        <>
          <line
            x1="50"
            y1="0"
            x2="50"
            y2="100"
            stroke={color}
            strokeWidth="0.8"
            strokeDasharray="3 3"
          />
          <line
            x1="0"
            y1="50"
            x2="100"
            y2="50"
            stroke={color}
            strokeWidth="0.8"
            strokeDasharray="3 3"
          />
        </>
      )}
      {/* Diagonals for Mi Zi Ge */}
      {style === 'mizige' && (
        <>
          <line
            x1="0"
            y1="0"
            x2="100"
            y2="100"
            stroke={color}
            strokeWidth="0.65"
            strokeDasharray="2.5 3.5"
            opacity="0.8"
          />
          <line
            x1="100"
            y1="0"
            x2="0"
            y2="100"
            stroke={color}
            strokeWidth="0.65"
            strokeDasharray="2.5 3.5"
            opacity="0.8"
          />
        </>
      )}
      {/* Inner proportion rectangle for Hui Gong Ge */}
      {style === 'huigongge' && (
        <>
          <rect
            x="22"
            y="14"
            width="56"
            height="72"
            fill="none"
            stroke={color}
            strokeWidth="0.85"
            strokeDasharray="3 2"
          />
          <line
            x1="50"
            y1="0"
            x2="50"
            y2="100"
            stroke={color}
            strokeWidth="0.6"
            strokeDasharray="2 3"
            opacity="0.6"
          />
        </>
      )}
    </svg>
  );
}

export const HanziCanvas = forwardRef<HanziCanvasHandle, HanziCanvasProps>(
  function HanziCanvas(
    {
      char,
      size = 240,
      mode = 'animate',
      gridStyle = 'mizige',
      gridColor = '#CBD5E1',
      showOutline = true,
      highlightRadical = true,
      speed = 1,
      autoAnimate = false,
      onStrokeComplete,
      onQuizComplete,
      onDataLoaded,
      className = '',
      testId,
    },
    ref
  ) {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const writerRef = useRef<HanziWriter | null>(null);
    const [loadError, setLoadError] = useState(false);

    // Keep latest callbacks in refs so writer does not tear down on parent re-renders
    const callbacksRef = useRef({ onStrokeComplete, onQuizComplete, onDataLoaded });
    callbacksRef.current = { onStrokeComplete, onQuizComplete, onDataLoaded };

    useEffect(() => {
      const container = mountRef.current;
      if (!container || !char) return;
      container.innerHTML = '';
      setLoadError(false);

      let cancelled = false;

      try {
        const writer = HanziWriter.create(container, char, {
          width: size,
          height: size,
          padding: Math.round(size * 0.09),
          showOutline,
          showCharacter: mode !== 'quiz',
          strokeColor: '#0F172A',
          radicalColor: highlightRadical ? '#0F766E' : '#0F172A',
          outlineColor: '#CBD5E1',
          drawingColor: '#0F172A',
          highlightColor: '#0F766E',
          drawingWidth: Math.max(14, Math.round(size * 0.085)),
          strokeAnimationSpeed: speed,
          delayBetweenStrokes: Math.max(120, Math.round(320 / speed)),
          showHintAfterMisses: 2,
          highlightOnComplete: true,
          onLoadCharDataSuccess: (data) => {
            if (!cancelled && data && Array.isArray(data.strokes)) {
              callbacksRef.current.onDataLoaded?.(data.strokes.length);
            }
          },
          onLoadCharDataError: () => {
            if (!cancelled) setLoadError(true);
          },
        });

        writerRef.current = writer;

        if (mode === 'quiz') {
          writer.quiz({
            onCorrectStroke: (strokeData) => {
              callbacksRef.current.onStrokeComplete?.({
                strokeNum: strokeData.strokeNum + 1,
                totalMistakes: strokeData.totalMistakes,
              });
            },
            onComplete: (summaryData) => {
              callbacksRef.current.onQuizComplete?.({
                totalMistakes: summaryData.totalMistakes,
              });
            },
          });
        } else if (autoAnimate) {
          writer.animateCharacter();
        }
      } catch {
        setLoadError(true);
      }

      return () => {
        cancelled = true;
        writerRef.current = null;
        if (container) container.innerHTML = '';
      };
    }, [char, size, mode, showOutline, highlightRadical, speed, autoAnimate]);

    useImperativeHandle(ref, () => ({
      animate: () => {
        writerRef.current?.animateCharacter();
      },
      startQuiz: () => {
        writerRef.current?.quiz({
          onCorrectStroke: (strokeData) => {
            callbacksRef.current.onStrokeComplete?.({
              strokeNum: strokeData.strokeNum + 1,
              totalMistakes: strokeData.totalMistakes,
            });
          },
          onComplete: (summaryData) => {
            callbacksRef.current.onQuizComplete?.({
              totalMistakes: summaryData.totalMistakes,
            });
          },
        });
      },
      showHint: () => {
        writerRef.current?.highlightStroke?.(0);
        // If in quiz mode, briefly flash outline
        writerRef.current?.showOutline();
        setTimeout(() => {
          if (!showOutline) writerRef.current?.hideOutline();
        }, 1200);
      },
      showOutline: () => writerRef.current?.showOutline(),
      hideOutline: () => writerRef.current?.hideOutline(),
    }));

    return (
      <div
        data-testid={testId}
        data-char={char}
        data-mode={mode}
        style={{ width: size, height: size }}
        className={`relative select-none overflow-hidden rounded-xl border border-slate-200 bg-white ${
          mode === 'quiz' ? 'cursor-crosshair touch-none' : 'cursor-pointer'
        } ${className}`}
        onClick={() => {
          if (mode === 'animate') {
            writerRef.current?.animateCharacter();
          }
        }}
      >
        <GridOverlaySvg style={gridStyle} color={gridColor} />
        <div ref={mountRef} className="relative z-10 h-full w-full" />
        {loadError && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/95">
            <span
              className="font-hanzi text-[#0F172A]"
              style={{ fontSize: Math.round(size * 0.62), lineHeight: 1 }}
            >
              {char}
            </span>
          </div>
        )}
      </div>
    );
  }
);

interface CharDataShape {
  strokes: string[];
  medians?: number[][][];
}

const strokeDataCache = new Map<string, CharDataShape | null>();

/**
 * Fetches and caches raw Make Me a Hanzi vector stroke paths for any character.
 */
export function useHanziStrokeData(char: string) {
  const [data, setData] = useState<CharDataShape | null>(() =>
    strokeDataCache.has(char) ? strokeDataCache.get(char) || null : null
  );
  const [loading, setLoading] = useState<boolean>(!strokeDataCache.has(char));

  useEffect(() => {
    if (!char) return;
    if (strokeDataCache.has(char)) {
      setData(strokeDataCache.get(char) || null);
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    HanziWriter.loadCharacterData(char)
      .then((res) => {
        const shaped = res && Array.isArray(res.strokes) ? (res as CharDataShape) : null;
        strokeDataCache.set(char, shaped);
        if (active) {
          setData(shaped);
          setLoading(false);
        }
      })
      .catch(() => {
        strokeDataCache.set(char, null);
        if (active) {
          setData(null);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [char]);

  return { data, loading };
}

/**
 * Renders the canonical stroke-by-stroke progressive sequence strip for a character,
 * highlighting the newly added stroke in cinnabar seal red (#C8281E).
 */
export function StrokeSequenceStrip({
  char,
  frameSize = 48,
  maxFrames = 20,
}: {
  char: string;
  frameSize?: number;
  maxFrames?: number;
}) {
  const { data, loading } = useHanziStrokeData(char);

  if (loading) {
    return (
      <div className="flex flex-wrap gap-1.5" aria-label="Loading stroke sequence">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            style={{ width: frameSize, height: frameSize }}
            className="rounded-lg border border-slate-200 bg-slate-50"
          />
        ))}
      </div>
    );
  }

  if (!data || !data.strokes.length) {
    return (
      <p className="text-xs text-slate-500">
        Stroke frames unavailable offline for “{char}”.
      </p>
    );
  }

  const strokes = data.strokes.slice(0, maxFrames);

  return (
    <div
      className="flex flex-wrap items-center gap-1.5"
      aria-label={`Step-by-step stroke sequence for ${char}, ${data.strokes.length} strokes`}
    >
      {strokes.map((_, stepIdx) => (
        <div
          key={stepIdx}
          style={{ width: frameSize, height: frameSize }}
          className="relative rounded-lg border border-slate-200 bg-white"
        >
          <span className="pointer-events-none absolute top-0.5 left-1 font-mono text-[9px] leading-none text-slate-400 tabular-nums">
            {stepIdx + 1}
          </span>
          <svg
            viewBox="0 0 1024 1024"
            className="h-full w-full p-1"
            aria-hidden="true"
          >
            <g transform="scale(1, -1) translate(0, -900)">
              {/* Faint full character ghost */}
              {data.strokes.map((pathD, j) => (
                <path key={`g-${j}`} d={pathD} fill="#E2E8F0" />
              ))}
              {/* Completed strokes in slate ink */}
              {data.strokes.slice(0, stepIdx).map((pathD, j) => (
                <path key={`p-${j}`} d={pathD} fill="#0F172A" />
              ))}
              {/* Current step stroke in imperial jade */}
              <path d={data.strokes[stepIdx]} fill="#0F766E" />
            </g>
          </svg>
        </div>
      ))}
    </div>
  );
}
