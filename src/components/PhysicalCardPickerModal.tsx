import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCw, Search, X } from 'lucide-react';
import { getTraditionDeck } from '../data/tarotSystems';
import {
  getLocalizedCardName,
  getLocalizedRank,
  getLocalizedSuitName,
} from '../i18n/cardLocales';
import { UI_TEXT, type AppLanguage } from '../i18n/translations';
import type {
  CustomDeckSkin,
  SuitType,
  TarotCard,
  TarotTraditionId,
} from '../types/tarot';
import { BottomSheet } from './BottomSheet';
import { resolveCardFace } from './TarotCardView';
import { TarotPlateImage } from './TarotPlateImage';

interface PhysicalCardPickerModalProps {
  open: boolean;
  isMobile: boolean;
  language: AppLanguage;
  traditionId: TarotTraditionId;
  slotLabel: string;
  usedCardIds: Set<string>;
  allowReversals: boolean;
  deckSkinId: string;
  customDeck?: CustomDeckSkin | null;
  onSelect: (card: TarotCard, isReversed: boolean) => void;
  onClose: () => void;
}

export function PhysicalCardPickerModal({
  open,
  isMobile,
  language,
  traditionId,
  slotLabel,
  usedCardIds,
  allowReversals,
  deckSkinId,
  customDeck,
  onSelect,
  onClose,
}: PhysicalCardPickerModalProps) {
  const t = UI_TEXT[language];
  const [query, setQuery] = useState('');
  const [suitFilter, setSuitFilter] = useState<SuitType | 'all'>('all');
  const [isReversed, setIsReversed] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const suitFilters: { id: SuitType | 'all'; label: string }[] = [
    { id: 'all', label: t.picker.all },
    { id: 'major', label: t.picker.major },
    { id: 'wands', label: getLocalizedSuitName('wands', language, traditionId) },
    { id: 'cups', label: getLocalizedSuitName('cups', language, traditionId) },
    { id: 'swords', label: getLocalizedSuitName('swords', language, traditionId) },
    { id: 'pentacles', label: getLocalizedSuitName('pentacles', language, traditionId) },
  ];

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setIsReversed(false);
    setSuitFilter('all');
    if (!isMobile) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 40);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', onKey);
      return () => {
        window.clearTimeout(id);
        window.removeEventListener('keydown', onKey);
      };
    }
  }, [open, isMobile, onClose]);

  const filtered = useMemo(() => {
    const deck = getTraditionDeck(traditionId);
    const q = query.trim().toLowerCase();
    const base = q
      ? deck.filter((c) => {
          const locName = getLocalizedCardName(c, traditionId, language).toLowerCase();
          return (
            locName.includes(q) ||
            c.nameZh.toLowerCase().includes(q) ||
            c.nameEn.toLowerCase().includes(q) ||
            c.roman.toLowerCase().includes(q) ||
            c.id.toLowerCase().includes(q)
          );
        })
      : deck;
    if (suitFilter === 'all') return base;
    return base.filter((c) => c.suit === suitFilter);
  }, [traditionId, language, query, suitFilter]);

  const pickerBody = (
    <div className="flex h-full flex-col">
      <div
        className="flex items-center gap-2.5 px-4 py-3 sm:px-5"
        style={{ borderBottom: '1px solid var(--line)' }}
      >
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
            style={{ color: 'var(--muted)' }}
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.picker.searchPlaceholder}
            className="h-11 w-full rounded-[4px] pl-9 pr-3 text-[14px]"
            style={{
              backgroundColor: 'var(--surface-recessed)',
              color: 'var(--ink)',
              border: '1px solid var(--line-strong)',
            }}
          />
        </div>

        {allowReversals && (
          <button
            type="button"
            onClick={() => setIsReversed((r) => !r)}
            className="btn-secondary min-h-[44px] px-3.5 text-[13px]"
            style={
              isReversed
                ? {
                    borderColor: 'var(--accent-line)',
                    color: 'var(--accent)',
                  }
                : undefined
            }
          >
            <RotateCw className="h-3.5 w-3.5" />
            {isReversed ? t.table.reversed : t.table.upright}
          </button>
        )}
      </div>

      {/* Touch Chips with flex-wrap so no suit ever clips off edge */}
      <div
        className="flex flex-wrap gap-1.5 px-4 py-2.5 sm:px-5"
        style={{ borderBottom: '1px solid var(--line)' }}
      >
        {suitFilters.map((s) => {
          const active = suitFilter === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSuitFilter(s.id)}
              className="touch-chip"
              style={{
                backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                color: active ? 'var(--accent)' : 'var(--muted)',
                border: `1px solid ${active ? 'var(--accent-line)' : 'var(--line)'}`,
              }}
            >
              {s.label}
            </button>
          );
        })}
      </div>

      <div className="grid flex-1 grid-cols-2 gap-2.5 overflow-y-auto p-4 sm:grid-cols-3 sm:p-5 md:grid-cols-4">
        {filtered.map((card) => {
          const used = usedCardIds.has(card.id);
          const face = resolveCardFace(card, deckSkinId, customDeck, 'thumb');
          const cardTitle = getLocalizedCardName(card, traditionId, language);
          return (
            <button
              key={card.id}
              type="button"
              disabled={used}
              onClick={() => onSelect(card, allowReversals ? isReversed : false)}
              className="editorial-tile flex min-h-[60px] items-center gap-3 rounded-[4px] p-2 text-left disabled:opacity-35"
              style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--line)' }}
            >
              <div
                className="h-14 shrink-0 overflow-hidden rounded-[2px]"
                style={{
                  aspectRatio: String(face.aspectRatio),
                  backgroundColor: face.paperGround,
                }}
              >
                <TarotPlateImage
                  src={face.src}
                  alt={cardTitle}
                  paperGround={face.paperGround}
                  filterClass={face.filterClass}
                  showVellum={face.showVellum}
                  imgStyle={{ transform: isReversed ? 'rotate(180deg)' : 'none' }}
                  retryLabel={t.table.retryImage}
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="line-clamp-2 text-[13px] font-medium leading-tight">
                  {cardTitle}
                </div>
                <div className="truncate font-mono-tabular text-[12px]" style={{ color: 'var(--muted)' }}>
                  {card.arcana === 'major'
                    ? card.roman
                    : `${getLocalizedSuitName(card.suit, language, traditionId)} ${getLocalizedRank(card.roman, language)}`}
                </div>
              </div>
            </button>
          );
        })}
        {filtered.length === 0 && (
          <div className="col-span-full py-12 text-center text-[14px]" style={{ color: 'var(--muted)' }}>
            {t.picker.empty}
          </div>
        )}
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <BottomSheet
        open={open}
        title={`${t.picker.titlePrefix} · ${slotLabel}`}
        onClose={onClose}
        maxHeightClass="max-h-[86dvh]"
      >
        {pickerBody}
      </BottomSheet>
    );
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ backgroundColor: 'rgba(6, 6, 5, 0.72)' }}
      role="dialog"
      aria-modal="true"
      aria-label={`${t.picker.titlePrefix} · ${slotLabel}`}
      onClick={onClose}
    >
      <div
        className="flex h-[78dvh] max-h-[680px] w-full max-w-3xl flex-col overflow-hidden rounded-[8px]"
        style={{
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--line-strong)',
          boxShadow: 'var(--card-shadow-lift)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between px-5 py-3.5"
          style={{ borderBottom: '1px solid var(--line)' }}
        >
          <h2 className="font-serif-editorial text-lg font-medium">
            {t.picker.titlePrefix} · {slotLabel}
          </h2>
          <button type="button" onClick={onClose} aria-label={t.inspector.close} className="btn-icon">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="min-h-0 flex-1">{pickerBody}</div>
      </div>
    </div>
  );
}
