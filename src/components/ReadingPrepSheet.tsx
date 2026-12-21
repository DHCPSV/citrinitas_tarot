import { useEffect, useRef } from 'react';
import { Maximize2, Plus } from 'lucide-react';
import {
  getLocalizedSlotLabel,
  getLocalizedSpreadDesc,
  getLocalizedSpreadName,
} from '../i18n/cardLocales';
import { UI_TEXT, type AppLanguage } from '../i18n/translations';
import type { SpreadTemplate } from '../types/tarot';
import { IconAutoShuffle, IconManualTrace, SpreadSchematic } from './AtelierIcons';
import { BottomSheet } from './BottomSheet';

interface ReadingPrepSheetProps {
  open: boolean;
  language: AppLanguage;
  question: string;
  isShuffling: boolean;
  allSpreads: SpreadTemplate[];
  selectedSpreadId: string;
  onChangeQuestion: (next: string) => void;
  onExpandQuestion: () => void;
  onSelectSpread: (spreadId: string) => void;
  onOpenNewSpread: () => void;
  onAutoShuffle: () => void;
  onManualShuffle: () => void;
  onClose: () => void;
}

/**
 * Single-layer Mobile Reading Preparation Sheet.
 * Focuses exclusively on inquiry + inline spread carousel + shuffle ritual
 * (zero nested modal-over-modal spread picker!).
 */
const ROMAN_SLOT = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

export function ReadingPrepSheet({
  open,
  language,
  question,
  isShuffling,
  allSpreads,
  selectedSpreadId,
  onChangeQuestion,
  onExpandQuestion,
  onSelectSpread,
  onOpenNewSpread,
  onAutoShuffle,
  onManualShuffle,
  onClose,
}: ReadingPrepSheetProps) {
  const t = UI_TEXT[language];
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const activeSpread = allSpreads.find((s) => s.id === selectedSpreadId) ?? allSpreads[0];

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 62)}px`;
  }, [question, open]);

  return (
    <BottomSheet open={open} title={t.table.beginReading} onClose={onClose}>
      <div className="space-y-4 px-4 pb-5 pt-3.5">
        {/* Inquiry Input (Auto-Wrapping + Expand Modal Trigger) */}
        <div
          className="flex items-center gap-2 rounded-[6px] px-3 py-2 transition-colors"
          style={{
            backgroundColor: 'var(--surface-recessed)',
            border: `1px solid ${question ? 'var(--accent-line)' : 'var(--line-strong)'}`,
          }}
        >
          <textarea
            ref={textareaRef}
            rows={1}
            value={question}
            onChange={(e) => onChangeQuestion(e.target.value)}
            placeholder={t.table.questionPlaceholder}
            aria-label={t.table.inquiryHeading}
            className="w-full resize-none overflow-y-auto bg-transparent font-serif-editorial text-[16px] leading-[1.45] outline-none placeholder:opacity-65"
            style={{ color: 'var(--ink)' }}
          />
          <button
            type="button"
            onClick={onExpandQuestion}
            aria-label={t.table.expandQuestion}
            title={t.table.expandQuestion}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] opacity-65 transition-opacity hover:opacity-100"
            style={{ color: question ? 'var(--accent)' : 'var(--muted)' }}
          >
            <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.7} />
          </button>
        </div>

        {/* Inline Horizontal Spread Selector — Zero Second Modal Nesting! */}
        <div>
          <div className="mb-2 flex items-center justify-between text-[12px]" style={{ color: 'var(--muted)' }}>
            <span>{t.table.selectSpread}</span>
          </div>
          <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1">
            {allSpreads.map((s) => {
              const active = s.id === selectedSpreadId;
              return (
                <button
                  key={s.id}
                  type="button"
                  disabled={isShuffling}
                  onClick={() => onSelectSpread(s.id)}
                  className="flex w-[98px] shrink-0 flex-col justify-between rounded-[6px] p-2.5 text-left transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-recessed)',
                    border: `1.5px solid ${active ? 'var(--accent)' : 'var(--line)'}`,
                    color: active ? 'var(--accent)' : 'var(--ink)',
                  }}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span style={{ color: active ? 'var(--accent)' : 'var(--ink-secondary)' }}>
                      <SpreadSchematic spread={s} />
                    </span>
                    <span className="font-mono-tabular text-[11px]" style={{ color: 'var(--muted)' }}>
                      {s.isFreeform ? '∞' : s.cardCount}
                    </span>
                  </div>
                  <div className="mt-2 truncate font-serif-editorial text-[13.5px] font-medium leading-tight">
                    {getLocalizedSpreadName(s, language)}
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              disabled={isShuffling}
              onClick={onOpenNewSpread}
              className="flex w-[86px] shrink-0 flex-col items-center justify-center gap-1.5 rounded-[6px] p-2.5 text-center transition-colors"
              style={{
                backgroundColor: 'var(--surface-recessed)',
                border: '1px dashed var(--line-strong)',
                color: 'var(--accent)',
              }}
            >
              <Plus className="h-4 w-4" />
              <span className="line-clamp-2 text-[11.5px] font-medium leading-tight">
                {t.studio.newSpread}
              </span>
            </button>
          </div>

          {/* Live Selected Spread Explanation & Position Guide */}
          {activeSpread && (
            <div
              className="mt-2.5 rounded-[6px] px-3 py-2.5"
              style={{
                backgroundColor: 'var(--surface-recessed)',
                border: '1px solid var(--line)',
              }}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span
                  className="font-serif-editorial text-[14px] font-medium"
                  style={{ color: 'var(--ink)' }}
                >
                  {getLocalizedSpreadName(activeSpread, language)}
                </span>
                <span
                  className="shrink-0 font-mono-tabular text-[11px]"
                  style={{ color: 'var(--accent)' }}
                >
                  {activeSpread.isFreeform
                    ? '∞'
                    : `${activeSpread.cardCount} ${t.studio.cardsUnit}`}
                </span>
              </div>
              <p
                className="mt-1 text-[12.5px] leading-[1.5]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {getLocalizedSpreadDesc(activeSpread, language)}
              </p>
              {!activeSpread.isFreeform && activeSpread.slots.length > 0 && (
                <div
                  className="mt-1.5 flex flex-wrap gap-x-2 gap-y-0.5 text-[11.5px] leading-[1.45]"
                  style={{ color: 'var(--muted)' }}
                >
                  {activeSpread.slots.map((slot, idx) => (
                    <span key={slot.id} className="inline-flex items-baseline gap-1">
                      <span className="font-mono-tabular text-[10.5px] opacity-80">
                        {ROMAN_SLOT[idx] ?? idx + 1}
                      </span>
                      <span>{getLocalizedSlotLabel(slot, language)}</span>
                      {idx < activeSpread.slots.length - 1 && (
                        <span className="ml-1 opacity-45">·</span>
                      )}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Equal-Priority Shuffle Actions */}
        <div className="grid grid-cols-2 gap-2.5 pt-0.5">
          <button
            type="button"
            disabled={isShuffling}
            onClick={onAutoShuffle}
            className="btn-primary h-[44px] min-h-[44px] w-full px-3"
          >
            <IconAutoShuffle size={16} />
            <span className="truncate">{isShuffling ? t.table.shuffling : t.table.shuffle}</span>
          </button>
          <button
            type="button"
            disabled={isShuffling}
            onClick={onManualShuffle}
            className="btn-secondary h-[44px] min-h-[44px] w-full px-3"
          >
            <IconManualTrace size={16} />
            <span className="truncate">{t.table.traceEntropy}</span>
          </button>
        </div>
      </div>
    </BottomSheet>
  );
}
