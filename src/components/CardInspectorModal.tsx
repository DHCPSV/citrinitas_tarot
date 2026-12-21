import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeftRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  Languages,
  RotateCw,
  Trash2,
  X,
} from 'lucide-react';
import { getCardEnglish } from '../data/cardEnglish';
import type { LocaleLiteratureBundle } from '../data/locales/types';
import { getDeckAspectRatio, TRADITION_MAP } from '../data/tarotSystems';
import {
  getCachedLocaleLiterature,
  loadLocaleLiterature,
  resolveTraditionLiterature,
} from '../data/traditionLiterature';
import { loadCardPersonalNote, saveCardPersonalNote } from '../db/storage';
import {
  getLocalizedAstrology,
  getLocalizedCardName,
  getLocalizedRank,
  getLocalizedSuitName,
} from '../i18n/cardLocales';
import { UI_TEXT, type AppLanguage } from '../i18n/translations';
import type {
  CardBackStyle,
  CustomDeckSkin,
  TarotCard,
  TarotTraditionId,
} from '../types/tarot';
import { ElementGlyph } from './AtelierIcons';
import { BottomSheet } from './BottomSheet';
import { TarotCardView } from './TarotCardView';

interface CardInspectorModalProps {
  card: TarotCard | null;
  traditionId: TarotTraditionId;
  isMobile: boolean;
  language: AppLanguage;
  initialReversed?: boolean;
  slotLabel?: string;
  slotDescription?: string;
  slotNote?: string;
  isCrossing?: boolean;
  deckSkinId: string;
  customDeck?: CustomDeckSkin | null;
  backStyle: CardBackStyle;
  pageIndicator?: string;
  onPrevCard?: () => void;
  onNextCard?: () => void;
  onClose: () => void;
  onToggleReversed?: () => void;
  onToggleCrossing?: () => void;
  onUpdateSlotNote?: (note: string) => void;
  onReplaceCard?: () => void;
  onRemoveCard?: () => void;
}

const EASE_ENTER: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CardInspectorModal({
  card,
  traditionId,
  isMobile,
  language,
  initialReversed = false,
  slotLabel,
  slotDescription,
  slotNote,
  isCrossing,
  deckSkinId,
  customDeck,
  backStyle,
  pageIndicator,
  onPrevCard,
  onNextCard,
  onClose,
  onToggleReversed,
  onToggleCrossing,
  onUpdateSlotNote,
  onReplaceCard,
  onRemoveCard,
}: CardInspectorModalProps) {
  const t = UI_TEXT[language];
  const cardKey = card ? `${traditionId}:${card.id}:${initialReversed ? 1 : 0}` : '';
  const [previewOverride, setPreviewOverride] = useState<{ key: string; reversed: boolean } | null>(
    null
  );
  const [showBack, setShowBack] = useState(false);
  const [showOriginalSource, setShowOriginalSource] = useState(false);
  const [expositionExpanded, setExpositionExpanded] = useState(false);
  const [mobileTab, setMobileTab] = useState<'literature' | 'card' | 'notes'>('literature');
  const [personalNote, setPersonalNote] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);
  const [localeBundle, setLocaleBundle] = useState<LocaleLiteratureBundle | null>(() =>
    getCachedLocaleLiterature(language)
  );
  const saveTimerRef = useRef<number | null>(null);

  const lexiconKey = card ? (traditionId === 'rws' ? card.id : `${traditionId}:${card.id}`) : '';

  useEffect(() => {
    let active = true;
    const cached = getCachedLocaleLiterature(language);
    setLocaleBundle(cached);
    if (!cached && language !== 'zh' && language !== 'en') {
      loadLocaleLiterature(language).then((bundle) => {
        if (active) setLocaleBundle(bundle);
      });
    }
    return () => {
      active = false;
    };
  }, [language]);

  useEffect(() => {
    setShowBack(false);
    setExpositionExpanded(false);
    setMobileTab('literature');
    setNoteSaved(false);
  }, [card?.id, traditionId, initialReversed]);

  // Reset source-language toggle when UI locale or tradition changes
  useEffect(() => {
    setShowOriginalSource(false);
  }, [language, traditionId]);

  useEffect(() => {
    if (!card || !lexiconKey) return;
    let active = true;
    loadCardPersonalNote(lexiconKey).then((saved) => {
      if (active) setPersonalNote(saved);
    });
    return () => {
      active = false;
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
      }
    };
  }, [card?.id, lexiconKey]);

  const handlePersonalNoteChange = (nextVal: string) => {
    if (!card || !lexiconKey) return;
    setPersonalNote(nextVal);
    setNoteSaved(false);
    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current);
    }
    const targetKey = lexiconKey;
    saveTimerRef.current = window.setTimeout(async () => {
      await saveCardPersonalNote(targetKey, nextVal);
      setNoteSaved(true);
    }, 350);
  };

  useEffect(() => {
    if (!card) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'INPUT'
      ) {
        if (e.key === 'ArrowLeft' && onPrevCard) onPrevCard();
        if (e.key === 'ArrowRight' && onNextCard) onNextCard();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [card, onClose, onPrevCard, onNextCard]);

  if (!card) {
    return isMobile ? (
      <BottomSheet open={false} title="" onClose={onClose}>
        <div />
      </BottomSheet>
    ) : null;
  }

  const effectivePreviewReversed =
    previewOverride && previewOverride.key === cardKey
      ? previewOverride.reversed
      : initialReversed;
  const activeReversed = onToggleReversed ? initialReversed : effectivePreviewReversed;
  const eng = getCardEnglish(card.id, card.suit, card.number);

  const neutralUp = language === 'zh' ? card.uprightMeaning : eng.upright;
  const neutralRev = language === 'zh' ? card.reversedMeaning : eng.reversed;

  const lit = resolveTraditionLiterature({
    traditionId,
    cardId: card.id,
    suit: card.suit,
    number: card.number,
    element: card.element,
    uiLang: language,
    showOriginal: showOriginalSource,
    neutralUp,
    neutralRev,
    neutralUpOrig: eng.upright,
    neutralRevOrig: eng.reversed,
    localeBundle,
  });

  const localizedAstrology = getLocalizedAstrology(card.astrology, language);
  const nativeCardTitle = getLocalizedCardName(card, traditionId, language);
  const localizedSuit = getLocalizedSuitName(card.suit, language, traditionId);
  const traditionMeta = TRADITION_MAP[traditionId];
  const deckAspect = getDeckAspectRatio(deckSkinId, customDeck);
  const modalCardScale = Math.min(1, deckAspect / 0.6);

  const expositionText = lit.exposition;
  const truncateLimit = lit.isShowingOriginal ? 460 : 240;
  const isLongExposition = expositionText.length > truncateLimit + 40;
  const displayedExposition =
    isLongExposition && !expositionExpanded
      ? lit.isShowingOriginal
        ? `${expositionText.slice(0, truncateLimit).replace(/\s+\S*$/, '')}…`
        : `${expositionText.slice(0, truncateLimit)}…`
      : expositionText;

  const pagerBar = (onPrevCard || onNextCard) && (
    <div
      className="flex items-center justify-between gap-2 border-b pb-3.5"
      style={{ borderColor: 'var(--line)' }}
    >
      <button
        type="button"
        disabled={!onPrevCard}
        onClick={onPrevCard}
        className="btn-ghost min-h-[36px] px-2.5 text-[13px]"
      >
        <ChevronLeft className="h-4 w-4" />
        {t.table.prevCard}
      </button>
      {pageIndicator && (
        <span className="font-mono-tabular text-[12px]" style={{ color: 'var(--muted)' }}>
          {pageIndicator}
        </span>
      )}
      <button
        type="button"
        disabled={!onNextCard}
        onClick={onNextCard}
        className="btn-ghost min-h-[36px] px-2.5 text-[13px]"
      >
        {t.table.nextCard}
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );

  const actionItems = [
    {
      key: 'reverse',
      icon: <RotateCw className="h-3.5 w-3.5 shrink-0" />,
      label: activeReversed ? t.inspector.setUpright : t.inspector.setReversed,
      onClick: () =>
        onToggleReversed
          ? onToggleReversed()
          : setPreviewOverride({ key: cardKey, reversed: !effectivePreviewReversed }),
    },
    {
      key: 'flip',
      icon: <Eye className="h-3.5 w-3.5 shrink-0" />,
      label: showBack ? t.inspector.flipToFront : t.inspector.flipToBack,
      onClick: () => setShowBack((b) => !b),
    },
    ...(onToggleCrossing
      ? [
          {
            key: 'cross',
            icon: <Compass className="h-3.5 w-3.5 shrink-0" />,
            label: isCrossing ? t.inspector.setVertical : t.inspector.setCrossing,
            onClick: onToggleCrossing,
          },
        ]
      : []),
    ...(onReplaceCard
      ? [
          {
            key: 'replace',
            icon: <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" />,
            label: t.inspector.replaceCard,
            onClick: onReplaceCard,
          },
        ]
      : []),
    ...(onRemoveCard
      ? [
          {
            key: 'remove',
            icon: <Trash2 className="h-3.5 w-3.5 shrink-0" />,
            label: t.inspector.removeCard,
            onClick: onRemoveCard,
          },
        ]
      : []),
  ];

  const actionControls = (
    <div className="grid w-full max-w-[252px] grid-cols-2 gap-2">
      {actionItems.map((item, idx) => {
        const isLastOdd = actionItems.length % 2 === 1 && idx === actionItems.length - 1;
        return (
          <button
            key={item.key}
            type="button"
            onClick={item.onClick}
            className={`btn-secondary min-h-[36px] w-full px-3 text-[12.5px] ${
              isLastOdd ? 'col-span-2' : ''
            }`}
          >
            {item.icon}
            <span className="truncate">{item.label}</span>
          </button>
        );
      })}
    </div>
  );

  const folioContent = (
    <div className="space-y-5">
      {pagerBar}

      {/* 1. Position Context, Card Title & Neutral Orientation Tag */}
      <div>
        <div className="mb-1 text-[12.5px]" style={{ color: 'var(--muted)' }}>
          {slotLabel
            ? `${slotLabel}${slotDescription ? ` · ${slotDescription}` : ''}`
            : `${traditionMeta.name[language]} · ${localizedSuit} ${getLocalizedRank(card.roman, language)}`}
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="font-serif-editorial text-3xl font-medium tracking-tight">
            {nativeCardTitle}
          </h2>
          <span
            className="inline-flex items-center rounded-[3px] px-2 py-0.5 text-[12px] font-medium"
            style={{
              backgroundColor: 'var(--surface-recessed)',
              border: '1px solid var(--line-strong)',
              color: 'var(--ink-secondary)',
            }}
          >
            {activeReversed ? t.table.reversed : t.table.upright}
          </span>
        </div>

        {/* Classical Esoteric Title (Quiet Serif Italic, Zero All-Caps Eyebrow) */}
        {lit.subAttributionValue && (
          <p
            className="mt-1 font-serif-editorial text-[15.5px] italic"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {lit.subAttributionValue}
          </p>
        )}
      </div>

      {/* 2. Authoritative Primary Literature First — Waite 1910 / Papus 1889 / Brera & BM 1907 */}
      <div
        className="space-y-4 rounded-[5px] p-4 sm:p-5"
        style={{
          backgroundColor: 'var(--surface-recessed)',
          border: '1px solid var(--line)',
        }}
      >
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
          style={{ borderColor: 'var(--line)' }}
        >
          <div className="flex min-w-0 items-center gap-2">
            <BookOpen className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-secondary)' }} />
            <h3 className="font-serif-editorial text-[16px] font-semibold">
              {lit.workHeading}
            </h3>
          </div>

          {lit.canToggleOriginal ? (
            <button
              type="button"
              onClick={() => setShowOriginalSource((v) => !v)}
              className="touch-chip min-h-[32px] gap-1.5 px-2.5 text-[12px]"
              style={{
                backgroundColor: showOriginalSource ? 'var(--accent-soft)' : 'var(--surface)',
                color: showOriginalSource ? 'var(--accent)' : 'var(--ink-secondary)',
                border: `1px solid ${showOriginalSource ? 'var(--accent-line)' : 'var(--line-strong)'}`,
              }}
            >
              <Languages className="h-3.5 w-3.5" />
              {showOriginalSource
                ? t.inspector.viewTranslation
                : `${t.inspector.viewOriginalPrefix} (${lit.originalLangNativeLabel})`}
            </button>
          ) : (
            language !== lit.originalLang && (
              <span
                className="inline-flex items-center gap-1 rounded-[3px] px-2 py-0.5 font-mono-tabular text-[11px]"
                style={{
                  backgroundColor: 'var(--surface)',
                  color: 'var(--muted)',
                  border: '1px solid var(--line)',
                }}
              >
                <Languages className="h-3 w-3" />
                {lit.originalLangNativeLabel}
              </span>
            )
          )}
        </div>

        <section>
          <h4
            className="text-[12px] font-medium"
            style={{ color: activeReversed ? 'var(--muted)' : 'var(--ink-secondary)' }}
          >
            {t.inspector.waiteUp}
          </h4>
          <p
            className="font-book-prose mt-1.5"
            style={{ color: activeReversed ? 'var(--ink-secondary)' : 'var(--ink)' }}
          >
            {lit.meaningUp}
          </p>
        </section>

        <section>
          <h4
            className="text-[12px] font-medium"
            style={{ color: activeReversed ? 'var(--ink-secondary)' : 'var(--muted)' }}
          >
            {t.inspector.waiteRev}
          </h4>
          <p
            className="font-book-prose mt-1.5"
            style={{ color: activeReversed ? 'var(--ink)' : 'var(--ink-secondary)' }}
          >
            {lit.meaningRev}
          </p>
        </section>

        {displayedExposition && (
          <section className="border-t pt-4" style={{ borderColor: 'var(--line)' }}>
            <h4 className="text-[12px] font-medium" style={{ color: 'var(--muted)' }}>
              {t.inspector.waiteExposition}
            </h4>
            <blockquote
              className="font-book-prose mt-2 whitespace-pre-line border-l-2 pl-4"
              style={{ borderColor: 'var(--line-strong)', color: 'var(--ink-secondary)' }}
            >
              {displayedExposition}
            </blockquote>
            {isLongExposition && (
              <button
                type="button"
                onClick={() => setExpositionExpanded((v) => !v)}
                className="btn-ghost mt-2 min-h-[34px] px-2.5 text-[13px]"
                style={{ color: 'var(--accent)' }}
              >
                {expositionExpanded ? t.inspector.collapseExposition : t.inspector.expandExposition}
              </button>
            )}
          </section>
        )}

        <p
          className="border-t pt-3 text-[11px] leading-relaxed"
          style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}
        >
          {lit.citation}
        </p>
      </div>

      {/* 3. Compact Classical Correspondences Plate (Clean Hairline, Custom SVG Element Glyph) */}
      <dl
        className="grid grid-cols-2 gap-x-6 gap-y-3 border-t pt-4 text-[13px]"
        style={{ borderColor: 'var(--line)' }}
      >
        <div>
          <dt style={{ color: 'var(--muted)' }}>{t.inspector.position}</dt>
          <dd className="mt-0.5 font-mono-tabular">
            {`${localizedSuit} · ${getLocalizedRank(card.roman, language)}`}
          </dd>
        </div>
        <div>
          <dt style={{ color: 'var(--muted)' }}>{t.inspector.element}</dt>
          <dd className="mt-0.5 flex items-center gap-1.5">
            <ElementGlyph element={card.element} size={13} />
            <span>
              {t.elements[card.element]}
              {card.subElement
                ? language === 'zh'
                  ? `（${t.elements[card.element]}中之${t.elements[card.subElement]}）`
                  : language === 'ja'
                  ? `（${t.elements[card.element]}の中の${t.elements[card.subElement]}）`
                  : ` (${t.elements[card.subElement]} / ${t.elements[card.element]})`
                : ''}
            </span>
          </dd>
        </div>
        {traditionId !== 'sola-busca' && (
          <div className={traditionId === 'rws' && (card.hebrewLetter || lit.sephirah) ? '' : 'col-span-2'}>
            <dt style={{ color: 'var(--muted)' }}>{t.inspector.astrology}</dt>
            <dd className="mt-0.5">{localizedAstrology}</dd>
          </div>
        )}
        {traditionId === 'rws' && lit.sephirah && (
          <div>
            <dt style={{ color: 'var(--muted)' }}>{t.inspector.kabbalah}</dt>
            <dd className="mt-0.5">
              {card.hebrewLetter ? `${card.hebrewLetter} · ${lit.sephirah}` : lit.sephirah}
            </dd>
          </div>
        )}
      </dl>

      {/* Per-Reading Slot Note */}
      {onUpdateSlotNote && (
        <div className="border-t pt-5" style={{ borderColor: 'var(--line)' }}>
          <label htmlFor="slot-note-input" className="block text-[13px]" style={{ color: 'var(--muted)' }}>
            {t.inspector.slotNote}
          </label>
          <textarea
            id="slot-note-input"
            rows={2}
            value={slotNote ?? ''}
            onChange={(e) => onUpdateSlotNote(e.target.value)}
            placeholder={t.inspector.slotNotePlaceholder}
            className="mt-1.5 w-full resize-none rounded-[4px] px-3 py-2.5 text-[14px]"
            style={{
              backgroundColor: 'var(--surface-recessed)',
              color: 'var(--ink)',
              border: '1px solid var(--line-strong)',
            }}
          />
        </div>
      )}

      {/* Persistent Personal Card Lexicon (Offline IndexedDB) */}
      <div className="border-t pt-5" style={{ borderColor: 'var(--line)' }}>
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="personal-lexicon-input" className="text-[13px]" style={{ color: 'var(--muted)' }}>
            {t.inspector.personalLexicon}
          </label>
          {noteSaved && (
            <span className="inline-flex items-center gap-1 text-[11px]" style={{ color: 'var(--accent)' }}>
              <Check className="h-3 w-3" />
              {t.inspector.saved}
            </span>
          )}
        </div>
        <textarea
          id="personal-lexicon-input"
          rows={3}
          value={personalNote}
          onChange={(e) => handlePersonalNoteChange(e.target.value)}
          placeholder={t.inspector.personalLexiconPlaceholder}
          className="mt-1.5 w-full resize-y rounded-[4px] px-3 py-2.5 text-[14px] leading-relaxed"
          style={{
            backgroundColor: 'var(--surface-recessed)',
            color: 'var(--ink)',
            border: '1px solid var(--line-strong)',
          }}
        />
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <BottomSheet
        open={Boolean(card)}
        title={nativeCardTitle}
        closeLabel={t.inspector.close}
        onClose={onClose}
        maxHeightClass="max-h-[92dvh]"
      >
        {/* Sticky Compact Card Header + Pager + 3-Tab Switcher — Primary Texts Immediately Above Fold! */}
        <div
          className="sticky top-0 z-20 px-4 pb-2.5 pt-3"
          style={{
            backgroundColor: 'var(--surface)',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileTab('card')}
              style={{ width: `${Math.round(48 * modalCardScale)}px` }}
              className="shrink-0"
              aria-label={t.inspector.tabCard}
            >
              <TarotCardView
                card={card}
                isRevealed={!showBack}
                isReversed={activeReversed}
                interactiveTilt={false}
                deckSkinId={deckSkinId}
                customDeck={customDeck}
                backStyle={backStyle}
              />
            </button>

            <div className="min-w-0 flex-1">
              <div className="truncate text-[11.5px]" style={{ color: 'var(--muted)' }}>
                {slotLabel
                  ? slotLabel
                  : `${traditionMeta.name[language]} · ${localizedSuit} ${getLocalizedRank(card.roman, language)}`}
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-2">
                <span className="font-serif-editorial text-[17px] font-medium leading-tight">
                  {nativeCardTitle}
                </span>
                <span
                  className="inline-flex items-center rounded-[3px] px-1.5 py-0.5 text-[11px] font-medium"
                  style={{
                    backgroundColor: 'var(--surface-recessed)',
                    border: '1px solid var(--line-strong)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {activeReversed ? t.table.reversed : t.table.upright}
                </span>
              </div>
              {lit.subAttributionValue && (
                <p
                  className="mt-0.5 truncate font-serif-editorial text-[12.5px] italic"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {lit.subAttributionValue}
                </p>
              )}
            </div>

            {onToggleReversed && (
              <button
                type="button"
                onClick={onToggleReversed}
                aria-label={activeReversed ? t.inspector.setUpright : t.inspector.setReversed}
                title={activeReversed ? t.inspector.setUpright : t.inspector.setReversed}
                className="btn-secondary h-[34px] min-h-[34px] w-[34px] shrink-0 p-0"
              >
                <RotateCw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {(onPrevCard || onNextCard) && (
            <div className="mt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={!onPrevCard}
                onClick={onPrevCard}
                className="btn-ghost h-[30px] min-h-[30px] px-2 text-[12px]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                {t.table.prevCard}
              </button>
              {pageIndicator && (
                <span className="font-mono-tabular text-[11.5px]" style={{ color: 'var(--muted)' }}>
                  {pageIndicator}
                </span>
              )}
              <button
                type="button"
                disabled={!onNextCard}
                onClick={onNextCard}
                className="btn-ghost h-[30px] min-h-[30px] px-2 text-[12px]"
              >
                {t.table.nextCard}
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <div className="mt-2 grid grid-cols-3 gap-1 rounded-[5px] p-1" style={{ backgroundColor: 'var(--surface-recessed)', border: '1px solid var(--line)' }}>
            {(
              [
                { id: 'literature', label: t.inspector.tabLiterature },
                { id: 'card', label: t.inspector.tabCard },
                { id: 'notes', label: t.inspector.tabNotes },
              ] as const
            ).map((tab) => {
              const active = mobileTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMobileTab(tab.id)}
                  className="h-[30px] rounded-[4px] text-[12.5px] font-medium transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--surface)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--muted)',
                    border: active ? '1px solid var(--line-strong)' : '1px solid transparent',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="px-4 pb-8 pt-4">
          {mobileTab === 'literature' && (
            <div
              className="space-y-4 rounded-[5px] p-4"
              style={{
                backgroundColor: 'var(--surface-recessed)',
                border: '1px solid var(--line)',
              }}
            >
              <div
                className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
                style={{ borderColor: 'var(--line)' }}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <BookOpen className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-secondary)' }} />
                  <h3 className="font-serif-editorial text-[15.5px] font-semibold">
                    {lit.workHeading}
                  </h3>
                </div>

                {lit.canToggleOriginal && (
                  <button
                    type="button"
                    onClick={() => setShowOriginalSource((v) => !v)}
                    className="touch-chip min-h-[32px] gap-1.5 px-2.5 text-[12px]"
                    style={{
                      backgroundColor: showOriginalSource ? 'var(--accent-soft)' : 'var(--surface)',
                      color: showOriginalSource ? 'var(--accent)' : 'var(--ink-secondary)',
                      border: `1px solid ${showOriginalSource ? 'var(--accent-line)' : 'var(--line-strong)'}`,
                    }}
                  >
                    <Languages className="h-3.5 w-3.5" />
                    {showOriginalSource
                      ? t.inspector.viewTranslation
                      : `${t.inspector.viewOriginalPrefix} (${lit.originalLangNativeLabel})`}
                  </button>
                )}
              </div>

              <section>
                <h4
                  className="text-[12px] font-medium"
                  style={{ color: activeReversed ? 'var(--muted)' : 'var(--ink-secondary)' }}
                >
                  {t.inspector.waiteUp}
                </h4>
                <p
                  className="font-book-prose mt-1.5"
                  style={{ color: activeReversed ? 'var(--ink-secondary)' : 'var(--ink)' }}
                >
                  {lit.meaningUp}
                </p>
              </section>

              <section>
                <h4
                  className="text-[12px] font-medium"
                  style={{ color: activeReversed ? 'var(--ink-secondary)' : 'var(--muted)' }}
                >
                  {t.inspector.waiteRev}
                </h4>
                <p
                  className="font-book-prose mt-1.5"
                  style={{ color: activeReversed ? 'var(--ink)' : 'var(--ink-secondary)' }}
                >
                  {lit.meaningRev}
                </p>
              </section>

              {displayedExposition && (
                <section className="border-t pt-4" style={{ borderColor: 'var(--line)' }}>
                  <h4 className="text-[12px] font-medium" style={{ color: 'var(--muted)' }}>
                    {t.inspector.waiteExposition}
                  </h4>
                  <blockquote
                    className="font-book-prose mt-2 whitespace-pre-line border-l-2 pl-4"
                    style={{ borderColor: 'var(--line-strong)', color: 'var(--ink-secondary)' }}
                  >
                    {displayedExposition}
                  </blockquote>
                  {isLongExposition && (
                    <button
                      type="button"
                      onClick={() => setExpositionExpanded((v) => !v)}
                      className="btn-ghost mt-2 min-h-[34px] px-2.5 text-[13px]"
                      style={{ color: 'var(--accent)' }}
                    >
                      {expositionExpanded ? t.inspector.collapseExposition : t.inspector.expandExposition}
                    </button>
                  )}
                </section>
              )}

              <p
                className="border-t pt-3 text-[11px] leading-relaxed"
                style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}
              >
                {lit.citation}
              </p>
            </div>
          )}

          {mobileTab === 'card' && (
            <div className="flex flex-col items-center space-y-5">
              <div style={{ width: `${Math.round(192 * modalCardScale)}px` }}>
                <TarotCardView
                  card={card}
                  isRevealed={!showBack}
                  isReversed={activeReversed}
                  deckSkinId={deckSkinId}
                  customDeck={customDeck}
                  backStyle={backStyle}
                  onClick={() => setShowBack((b) => !b)}
                />
              </div>

              {actionControls}

              <dl
                className="grid w-full grid-cols-2 gap-x-6 gap-y-3 border-t pt-4 text-[13px]"
                style={{ borderColor: 'var(--line)' }}
              >
                <div>
                  <dt style={{ color: 'var(--muted)' }}>{t.inspector.position}</dt>
                  <dd className="mt-0.5 font-mono-tabular">
                    {`${localizedSuit} · ${getLocalizedRank(card.roman, language)}`}
                  </dd>
                </div>
                <div>
                  <dt style={{ color: 'var(--muted)' }}>{t.inspector.element}</dt>
                  <dd className="mt-0.5 flex items-center gap-1.5">
                    <ElementGlyph element={card.element} size={13} />
                    <span>
                      {t.elements[card.element]}
                      {card.subElement
                        ? language === 'zh'
                          ? `（${t.elements[card.element]}中之${t.elements[card.subElement]}）`
                          : language === 'ja'
                          ? `（${t.elements[card.element]}の中の${t.elements[card.subElement]}）`
                          : ` (${t.elements[card.subElement]} / ${t.elements[card.element]})`
                        : ''}
                    </span>
                  </dd>
                </div>
                {traditionId !== 'sola-busca' && (
                  <div className={traditionId === 'rws' && (card.hebrewLetter || lit.sephirah) ? '' : 'col-span-2'}>
                    <dt style={{ color: 'var(--muted)' }}>{t.inspector.astrology}</dt>
                    <dd className="mt-0.5">{localizedAstrology}</dd>
                  </div>
                )}
                {traditionId === 'rws' && lit.sephirah && (
                  <div>
                    <dt style={{ color: 'var(--muted)' }}>{t.inspector.kabbalah}</dt>
                    <dd className="mt-0.5">
                      {card.hebrewLetter ? `${card.hebrewLetter} · ${lit.sephirah}` : lit.sephirah}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          )}

          {mobileTab === 'notes' && (
            <div className="space-y-5">
              {onUpdateSlotNote && (
                <div>
                  <label htmlFor="slot-note-input-mobile" className="block text-[13px]" style={{ color: 'var(--muted)' }}>
                    {t.inspector.slotNote}
                  </label>
                  <textarea
                    id="slot-note-input-mobile"
                    rows={3}
                    value={slotNote ?? ''}
                    onChange={(e) => onUpdateSlotNote(e.target.value)}
                    placeholder={t.inspector.slotNotePlaceholder}
                    className="mt-1.5 w-full resize-y rounded-[4px] px-3 py-2.5 text-[14px]"
                    style={{
                      backgroundColor: 'var(--surface-recessed)',
                      color: 'var(--ink)',
                      border: '1px solid var(--line-strong)',
                    }}
                  />
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="personal-lexicon-input-mobile" className="text-[13px]" style={{ color: 'var(--muted)' }}>
                    {t.inspector.personalLexicon}
                  </label>
                  {noteSaved && (
                    <span className="inline-flex items-center gap-1 text-[11px]" style={{ color: 'var(--accent)' }}>
                      <Check className="h-3 w-3" />
                      {t.inspector.saved}
                    </span>
                  )}
                </div>
                <textarea
                  id="personal-lexicon-input-mobile"
                  rows={5}
                  value={personalNote}
                  onChange={(e) => handlePersonalNoteChange(e.target.value)}
                  placeholder={t.inspector.personalLexiconPlaceholder}
                  className="mt-1.5 w-full resize-y rounded-[4px] px-3 py-2.5 text-[14px] leading-relaxed"
                  style={{
                    backgroundColor: 'var(--surface-recessed)',
                    color: 'var(--ink)',
                    border: '1px solid var(--line-strong)',
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </BottomSheet>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.16 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-6"
        style={{ backgroundColor: 'rgba(6, 6, 5, 0.74)' }}
        role="dialog"
        aria-modal="true"
        aria-label={nativeCardTitle}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.24, ease: EASE_ENTER }}
          className="relative flex max-h-[90dvh] w-full max-w-[880px] overflow-hidden rounded-[8px]"
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--line-strong)',
            boxShadow: 'inset 0 1px 0 var(--top-light), var(--card-shadow-lift)',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className="flex w-[328px] shrink-0 flex-col items-center justify-center p-8"
            style={{
              backgroundColor: 'var(--table-ground)',
              borderRight: '1px solid var(--line)',
            }}
          >
            <div style={{ width: `${Math.round(228 * modalCardScale)}px` }}>
              <TarotCardView
                card={card}
                isRevealed={!showBack}
                isReversed={activeReversed}
                deckSkinId={deckSkinId}
                customDeck={customDeck}
                backStyle={backStyle}
                onClick={() => setShowBack((b) => !b)}
              />
            </div>
            <div className="mt-6">{actionControls}</div>
          </div>

          <div className="relative flex-1 overflow-y-auto p-8">
            <button
              type="button"
              onClick={onClose}
              aria-label={t.inspector.close}
              className="btn-icon absolute right-4 top-4"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="pr-6">{folioContent}</div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
