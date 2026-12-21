import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Layers, MoveHorizontal, X } from 'lucide-react';
import type { AppLanguage } from '../types/tarot';

interface OnboardingCopy {
  eyebrow: string;
  skip: string;
  prev: string;
  next: string;
  start: string;
  replayLabel: string;
  replayButton: string;
  steps: { title: string; body: string }[];
}

export const ONBOARDING_COPY: Record<AppLanguage, OnboardingCopy> = {
  zh: {
    eyebrow: '使用引导',
    skip: '跳过',
    prev: '上一步',
    next: '下一步',
    start: '开始使用',
    replayLabel: '软件引导',
    replayButton: '重新查看引导',
    steps: [
      {
        title: '选定牌阵与公版牌组',
        body: '在主页输入问题，选择牌阵与历史体系（韦特 1909、马赛 1701–1890、索拉·布斯卡 1491），也可直接选择「记录实体牌」。',
      },
      {
        title: '洗牌与 1–78 圆形轮盘抽牌',
        body: '每次洗牌后，78 张牌会按当前顺序重新编为 1–78（不绑定特定牌面）。桌面端滚轮旋转、点击抽牌；手机端左右拖向边缘可连续转动轮盘，选定后向上轻滑即可抽出。',
      },
      {
        title: '原典查阅与记录',
        body: '翻开牌面后点击任意一张，即可对照公开文献与专业书籍原文（支持一键切回原著语种），并在笔记栏保存记录或导出 PNG / AI 文本。',
      },
    ],
  },
  en: {
    eyebrow: 'Quick Guide',
    skip: 'Skip',
    prev: 'Back',
    next: 'Next',
    start: 'Get Started',
    replayLabel: 'App Guide',
    replayButton: 'Replay Guide',
    steps: [
      {
        title: 'Choose a Spread & Deck',
        body: 'Enter your question on the Table, pick a spread and public-domain edition (RWS 1909, Marseille 1701–1890, Sola-Busca 1491), or log draws from a physical deck.',
      },
      {
        title: 'Shuffle & Draw From the Wheel',
        body: 'After each shuffle, all 78 cards receive fresh position numbers 1–78 (purely spatial, never tied to specific cards). On desktop, scroll the mouse wheel and click to draw. On mobile, drag toward the left/right edges to spin the wheel, then swipe up on a card to pull it out.',
      },
      {
        title: 'Primary Texts & Archive',
        body: 'Tap any revealed card to read published book references (with a one-tap source-language toggle), keep notes, and export PNG spreads or structured prompts.',
      },
    ],
  },
  ja: {
    eyebrow: 'ご利用ガイド',
    skip: 'スキップ',
    prev: '戻る',
    next: '次へ',
    start: '始める',
    replayLabel: 'アプリガイド',
    replayButton: 'ガイドを再表示',
    steps: [
      {
        title: 'スプレッドとデッキを選ぶ',
        body: 'ホームで問いを入力し、スプレッドとパブリックドメイン版デッキ（RWS 1909・マルセイユ・ソラ＝ブスカ）を選択します。実物カードの記録にも対応しています。',
      },
      {
        title: 'シャッフルと 1–78 円形ホイール',
        body: 'シャッフルのたびに全78枚へ位置番号 1–78 が新たに振られます（特定のカードには紐づきません）。PCはホイール回転＋クリック、スマホは左右の端へドラッグして回し、カードを上へスワイプすると引けます。',
      },
      {
        title: '原典の閲覧と記録',
        body: '開いたカードをタップすると、公開文献の解説（原語切替対応）やノート確認、PNG・AI向けテキストの出力ができます。',
      },
    ],
  },
  fr: {
    eyebrow: 'Guide rapide',
    skip: 'Passer',
    prev: 'Précédent',
    next: 'Suivant',
    start: 'Commencer',
    replayLabel: 'Guide',
    replayButton: 'Revoir le guide',
    steps: [
      {
        title: 'Choisir le tirage et le jeu',
        body: 'Saisissez votre question, choisissez un tirage et une édition du domaine public (RWS 1909, Marseille, Sola-Busca), ou enregistrez un jeu physique.',
      },
      {
        title: 'Mélanger et tirer sur la roue 1–78',
        body: 'Après chaque mélange, les 78 lames sont numérotées de 1 à 78 selon leur position (sans lien fixe avec une arcane). Sur ordinateur, faites défiler et cliquez. Sur mobile, glissez vers les bords pour tourner la roue, puis glissez vers le haut pour tirer.',
      },
      {
        title: 'Sources et journal',
        body: 'Touchez une lame retournée pour consulter les ouvrages de référence (avec accès à la langue d’origine), prendre des notes et exporter en PNG ou texte structuré.',
      },
    ],
  },
  es: {
    eyebrow: 'Guía rápida',
    skip: 'Omitir',
    prev: 'Atrás',
    next: 'Siguiente',
    start: 'Empezar',
    replayLabel: 'Guía',
    replayButton: 'Ver guía de nuevo',
    steps: [
      {
        title: 'Elige tirada y baraja',
        body: 'Escribe tu pregunta, elige tirada y edición de dominio público (RWS 1909, Marsella, Sola-Busca), o registra cartas físicas.',
      },
      {
        title: 'Baraja y extrae en la rueda 1–78',
        body: 'Tras cada barajado las 78 cartas reciben números 1–78 según su posición (sin fijarse a ninguna carta). En escritorio gira con la rueda y haz clic. En móvil desliza hacia los bordes para girar y desliza hacia arriba para sacar la carta.',
      },
      {
        title: 'Fuentes y diario',
        body: 'Toca cualquier carta boca arriba para consultar libros de referencia (con cambio al idioma original), guardar notas y exportar PNG o texto estructurado.',
      },
    ],
  },
  de: {
    eyebrow: 'Kurzanleitung',
    skip: 'Überspringen',
    prev: 'Zurück',
    next: 'Weiter',
    start: 'Starten',
    replayLabel: 'Anleitung',
    replayButton: 'Anleitung erneut zeigen',
    steps: [
      {
        title: 'Legesystem & Deck wählen',
        body: 'Gib deine Frage ein, wähle ein System und ein gemeinfreies Deck (RWS 1909, Marseille, Sola-Busca) oder erfasse physische Ziehungen.',
      },
      {
        title: 'Mischen & im 1–78-Rad ziehen',
        body: 'Nach jedem Mischen erhalten alle 78 Karten frische Positionsnummern 1–78 (rein räumlich). Am Desktop drehen mit dem Mausrad und klicken; am Handy zu den Rändern ziehen zum Drehen und nach oben wischen zum Ziehen.',
      },
      {
        title: 'Quellen & Journal',
        body: 'Tippe auf eine aufgedeckte Karte, um Originalquellen (mit Sprachwechsel) zu lesen, Notizen zu speichern und als PNG oder strukturierten Text zu exportieren.',
      },
    ],
  },
};

export const WHEEL_HINT_COPY: Record<
  AppLanguage,
  { desktop: string; mobile: string; pullRelease: string }
> = {
  zh: {
    desktop: '滚轮旋转 · 点击抽牌',
    mobile: '左右拖至边缘转盘 · 上滑抽牌',
    pullRelease: '松手抽出',
  },
  en: {
    desktop: 'Scroll to spin · Click to draw',
    mobile: 'Drag edges to spin · Swipe up to draw',
    pullRelease: 'Release to draw',
  },
  ja: {
    desktop: 'ホイールで回転 · クリックで引く',
    mobile: '左右端で回転 · 上スワイプで引く',
    pullRelease: '離して引く',
  },
  fr: {
    desktop: 'Molette pour tourner · Cliquer pour tirer',
    mobile: 'Bords pour tourner · Glisser en haut pour tirer',
    pullRelease: 'Relâcher pour tirer',
  },
  es: {
    desktop: 'Rueda para girar · Clic para sacar',
    mobile: 'Bordes para girar · Desliza arriba para sacar',
    pullRelease: 'Suelta para sacar',
  },
  de: {
    desktop: 'Mausrad zum Drehen · Klick zum Ziehen',
    mobile: 'Ränder drehen · Nach oben wischen zieht',
    pullRelease: 'Loslassen zum Ziehen',
  },
};

interface OnboardingGuideModalProps {
  open: boolean;
  language: AppLanguage;
  onComplete: () => void;
}

const EASE_ENTER: [number, number, number, number] = [0.22, 1, 0.36, 1];
const STEP_ICONS = [Layers, MoveHorizontal, BookOpen];

export function OnboardingGuideModal({
  open,
  language,
  onComplete,
}: OnboardingGuideModalProps) {
  const [step, setStep] = useState(0);
  const copy = ONBOARDING_COPY[language];

  useEffect(() => {
    if (open) setStep(0);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onComplete();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onComplete]);

  const current = copy.steps[step];
  const Icon = STEP_ICONS[step] ?? Layers;
  const isLast = step >= copy.steps.length - 1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          style={{ backgroundColor: 'rgba(6, 8, 7, 0.72)' }}
          role="dialog"
          aria-modal="true"
          aria-label={copy.eyebrow}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.24, ease: EASE_ENTER }}
            className="w-full max-w-[440px] overflow-hidden rounded-[10px]"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--line-strong)',
              boxShadow: 'inset 0 1px 0 var(--top-light), 0 28px 60px rgba(0, 0, 0, 0.5)',
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-5 py-3.5"
              style={{ borderBottom: '1px solid var(--line)' }}
            >
              <span
                className="font-mono-tabular text-[11.5px] uppercase tracking-[0.1em]"
                style={{ color: 'var(--accent)' }}
              >
                {copy.eyebrow} · {step + 1} / {copy.steps.length}
              </span>
              <button
                type="button"
                onClick={onComplete}
                className="inline-flex items-center gap-1 rounded-[4px] px-2 py-1 text-[12px] transition-colors"
                style={{ color: 'var(--muted)' }}
              >
                <span>{copy.skip}</span>
                <X className="h-3.5 w-3.5" strokeWidth={1.7} />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-6">
              <div
                className="mb-4 flex h-11 w-11 items-center justify-center rounded-[8px]"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  border: '1px solid var(--accent-line)',
                  color: 'var(--accent)',
                }}
              >
                <Icon className="h-5 w-5" strokeWidth={1.6} />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.16 }}
                >
                  <h2
                    className="font-serif-editorial text-[20px] font-medium leading-snug"
                    style={{ color: 'var(--ink)' }}
                  >
                    {current.title}
                  </h2>
                  <p
                    className="mt-2.5 text-[14px] leading-[1.72]"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {current.body}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Step dots */}
              <div className="mt-6 flex items-center gap-1.5">
                {copy.steps.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`${idx + 1} / ${copy.steps.length}`}
                    onClick={() => setStep(idx)}
                    className="h-[3px] rounded-full transition-all"
                    style={{
                      width: idx === step ? 24 : 10,
                      backgroundColor: idx === step ? 'var(--accent)' : 'var(--line-strong)',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Footer Controls */}
            <div
              className="flex items-center justify-between gap-3 px-5 py-3.5"
              style={{ borderTop: '1px solid var(--line)', backgroundColor: 'var(--chrome-bg)' }}
            >
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="btn-ghost min-h-[38px] px-3 text-[13px] disabled:opacity-35"
              >
                {copy.prev}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (isLast) onComplete();
                  else setStep((s) => s + 1);
                }}
                className="btn-primary min-h-[38px] px-5 text-[13.5px]"
              >
                {isLast ? copy.start : copy.next}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
