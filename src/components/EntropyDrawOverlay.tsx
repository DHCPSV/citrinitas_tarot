import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, RotateCcw, X } from 'lucide-react';
import { UI_TEXT, type AppLanguage } from '../i18n/translations';
import { tarotAcoustics } from '../utils/audio';
import { type GestureStrokeSample } from '../utils/physicalDeck';

interface EntropyDrawOverlayProps {
  open: boolean;
  language: AppLanguage;
  soundEnabled: boolean;
  allowReversals: boolean;
  isDark?: boolean;
  onCancel: () => void;
  onComplete: (samples: GestureStrokeSample[]) => void;
}

const TARGET_SAMPLES = 72;

/**
 * Tactile Hand-Wash & Gesture-Line Entropy Canvas.
 * Lets the reader draw lines or wash swirls freely across the reading cloth:
 * - Coordinates, micro-timing jitter, and wrist curvature seed SHA-256 + 7 GSR riffles.
 * - Rigid-card contact torque physics turns cards organically according to the reader's
 *   own hand motion (calm straight lines vs circular wash swirls) — zero hardcoded reversal rate.
 * - Strictly event-driven: 0% idle GPU/CPU cost on smartphones.
 */
export function EntropyDrawOverlay({
  open,
  language,
  soundEnabled,
  allowReversals,
  isDark = true,
  onCancel,
  onComplete,
}: EntropyDrawOverlayProps) {
  const t = UI_TEXT[language];
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const canvasRectRef = useRef<{ left: number; top: number; width: number; height: number } | null>(null);
  const accentColorRef = useRef<string>('#cfb073');
  const samplesRef = useRef<GestureStrokeSample[]>([]);
  const strokeIdRef = useRef(0);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const lastSoundRef = useRef(0);

  const [sampleCount, setSampleCount] = useState(0);
  const [strokeCount, setStrokeCount] = useState(0);

  const clearCanvas = () => {
    samplesRef.current = [];
    strokeIdRef.current = 0;
    lastPointRef.current = null;
    setSampleCount(0);
    setStrokeCount(0);
    const c = canvasRef.current;
    if (c) {
      const ctx = c.getContext('2d');
      ctx?.clearRect(0, 0, c.width, c.height);
    }
  };

  useEffect(() => {
    if (!open) return;
    clearCanvas();
    const style = getComputedStyle(document.documentElement);
    accentColorRef.current = style.getPropertyValue('--accent').trim() || '#cfb073';

    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      canvasRectRef.current = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      };
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      const ctx = canvas.getContext('2d');
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [open]);

  if (!open) return null;

  const progress = Math.min(100, Math.round((sampleCount / TARGET_SAMPLES) * 100));
  const ready = sampleCount >= 18;

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    strokeIdRef.current += 1;
    setStrokeCount(strokeIdRef.current);

    const rect = canvas.getBoundingClientRect();
    canvasRectRef.current = {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    };
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = Math.max(0, Math.min(1, x / Math.max(rect.width, 1)));
    const ny = Math.max(0, Math.min(1, y / Math.max(rect.height, 1)));
    const now = performance.now();
    lastPointRef.current = { x, y, t: now };

    samplesRef.current.push({ nx, ny, t: now, strokeId: strokeIdRef.current });
    setSampleCount(samplesRef.current.length);
    tarotAcoustics.playSlide(soundEnabled);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    const prev = lastPointRef.current;
    const rect = canvasRectRef.current;
    if (!canvas || !prev || !rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const now = performance.now();

    const dist = Math.hypot(x - prev.x, y - prev.y);
    if (dist < 4) return;

    const dt = Math.max(1, now - prev.t);
    const speed = dist / dt;
    const lineWidth = Math.max(1.2, Math.min(3.4, 3.2 - speed * 1.1));

    const ctx = canvas.getContext('2d');
    if (ctx) {
      const col = accentColorRef.current;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = col;
      ctx.globalAlpha = 0.72;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(x, y);
      ctx.stroke();

      ctx.globalAlpha = 0.16;
      ctx.lineWidth = lineWidth * 2.6;
      ctx.stroke();
      ctx.restore();
    }

    const nx = Math.max(0, Math.min(1, x / Math.max(rect.width, 1)));
    const ny = Math.max(0, Math.min(1, y / Math.max(rect.height, 1)));
    lastPointRef.current = { x, y, t: now };
    samplesRef.current.push({ nx, ny, t: now, strokeId: strokeIdRef.current });

    const nextLen = samplesRef.current.length;
    const prevPct = Math.min(100, Math.round((sampleCount / TARGET_SAMPLES) * 100));
    const nextPct = Math.min(100, Math.round((nextLen / TARGET_SAMPLES) * 100));
    if (nextPct !== prevPct || (!ready && nextLen >= 18)) {
      setSampleCount(nextLen);
    }

    if (soundEnabled && now - lastSoundRef.current > 210) {
      lastSoundRef.current = now;
      tarotAcoustics.playSlide(true);
    }
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    lastPointRef.current = null;
    setSampleCount(samplesRef.current.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="absolute inset-0 z-30 flex flex-col justify-between"
      style={{
        backgroundColor: isDark ? 'rgba(8, 12, 10, 0.56)' : 'rgba(242, 236, 224, 0.72)',
      }}
    >
      {/* Top quiet ritual cue */}
      <div className="pointer-events-none flex flex-col items-center px-6 pt-8 text-center">
        <p className="font-serif-editorial text-[20px] font-medium" style={{ color: 'var(--ink)' }}>
          {t.entropy.headline}
        </p>
        <p className="mt-1.5 max-w-md text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
          {allowReversals ? t.entropy.physicsHintReversals : t.entropy.physicsHintUpright}
        </p>
      </div>

      {/* Full-Surface Interactive Calligraphic Wash Canvas */}
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="absolute inset-0 h-full w-full cursor-crosshair"
        style={{ touchAction: 'none' }}
      />

      {/* Bottom Poised Control Dock */}
      <div className="relative z-10 mx-auto mb-6 w-full max-w-md px-4">
        <div
          className="rounded-[6px] p-4"
          style={{
            backgroundColor: 'var(--chrome-bg)',
            border: `1px solid ${progress >= 100 ? 'var(--accent-line)' : 'var(--line-strong)'}`,
            boxShadow: 'var(--card-shadow)',
          }}
        >
          <div className="mb-2 flex items-center justify-between text-[12px]">
            <span className="font-mono-tabular" style={{ color: 'var(--ink-secondary)' }}>
              {strokeCount} {t.entropy.strokesUnit}
            </span>
            <span className="font-mono-tabular" style={{ color: 'var(--muted)' }}>
              {progress}%
            </span>
          </div>

          <div
            className="mb-4 h-[3px] w-full overflow-hidden rounded-full"
            style={{ backgroundColor: 'var(--line)' }}
          >
            <div
              className="h-full transition-all duration-150"
              style={{ width: `${progress}%`, backgroundColor: 'var(--accent)' }}
            />
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onCancel}
                className="btn-ghost min-h-[40px] px-3 text-[13px]"
              >
                <X className="h-4 w-4" />
                {t.entropy.cancel}
              </button>
              {sampleCount > 0 && (
                <button
                  type="button"
                  onClick={clearCanvas}
                  aria-label={t.entropy.clear}
                  className="btn-icon h-10 w-10"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              disabled={!ready}
              onClick={() => onComplete([...samplesRef.current])}
              className="btn-primary min-h-[40px] px-5 text-[14px]"
            >
              <Check className="h-4 w-4" />
              {t.entropy.confirm}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
