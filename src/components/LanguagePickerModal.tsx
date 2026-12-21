import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, EyeOff, Globe, X } from 'lucide-react';
import {
  LANGUAGE_OPTIONS,
  UI_TEXT,
  type AppLanguage,
} from '../i18n/translations';
import { BottomSheet } from './BottomSheet';

interface LanguagePickerModalProps {
  open: boolean;
  isMobile: boolean;
  language: AppLanguage;
  hideNavLanguageButton?: boolean;
  onHideNavLanguageButton?: () => void;
  required?: boolean;
  onSelect: (lang: AppLanguage) => void;
  onClose: () => void;
}

const EASE_ENTER: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function LanguagePickerModal({
  open,
  isMobile,
  language,
  hideNavLanguageButton,
  onHideNavLanguageButton,
  required = false,
  onSelect,
  onClose,
}: LanguagePickerModalProps) {
  const t = UI_TEXT[language];

  const hideButtonNode =
    !required && !hideNavLanguageButton && onHideNavLanguageButton ? (
      <button
        type="button"
        onClick={() => {
          onHideNavLanguageButton();
          onClose();
        }}
        className="inline-flex h-[28px] shrink-0 items-center gap-1 rounded-[5px] px-2 text-[11.5px] font-medium transition-colors"
        style={{
          backgroundColor: 'var(--surface-recessed)',
          border: '1px solid var(--line)',
          color: 'var(--muted)',
        }}
      >
        <EyeOff className="h-3 w-3 shrink-0" strokeWidth={1.7} />
        <span>{t.languageModal.hideButton}</span>
      </button>
    ) : null;

  useEffect(() => {
    if (!open || isMobile || required) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, isMobile, required, onClose]);

  const gridBody = (
    <div className="p-4 sm:p-5">
      <div className="grid grid-cols-2 gap-2.5">
        {LANGUAGE_OPTIONS.map((opt) => {
          const active = opt.code === language;
          return (
            <button
              key={opt.code}
              type="button"
              onClick={() => {
                onSelect(opt.code);
                onClose();
              }}
              className="editorial-tile flex h-[52px] items-center justify-between gap-2 rounded-[5px] px-3.5 text-left"
              style={{
                backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-recessed)',
                border: `1.5px solid ${active ? 'var(--accent)' : 'var(--line)'}`,
              }}
            >
              <span
                className="truncate text-[15px] font-medium"
                style={{ color: active ? 'var(--accent)' : 'var(--ink)' }}
              >
                {opt.nativeName}
              </span>
              {active ? (
                <span
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--btn-ink)' }}
                >
                  <Check className="h-3 w-3" />
                </span>
              ) : (
                <span
                  className="shrink-0 font-mono-tabular text-[11px]"
                  style={{ color: 'var(--muted)' }}
                >
                  {opt.code.toUpperCase()}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <BottomSheet
        open={open}
        title={required ? 'Language · 语言' : t.languageModal.title}
        headerAction={hideButtonNode}
        closeLabel={t.languageModal.close}
        hideClose={required}
        onClose={required ? () => {} : onClose}
      >
        {gridBody}
      </BottomSheet>
    );
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          style={{ backgroundColor: 'rgba(6, 6, 5, 0.68)' }}
          role="dialog"
          aria-modal="true"
          aria-label={t.languageModal.title}
          onClick={required ? undefined : onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.22, ease: EASE_ENTER }}
            className="w-full max-w-[400px] overflow-hidden rounded-[8px]"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--line-strong)',
              boxShadow: 'inset 0 1px 0 var(--top-light), var(--card-shadow-lift)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between gap-2 px-5 py-3.5"
              style={{ borderBottom: '1px solid var(--line)' }}
            >
              <div className="flex min-w-0 flex-wrap items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0" strokeWidth={1.6} style={{ color: 'var(--accent)' }} />
                <h2 className="font-serif-editorial text-lg font-medium">
                  {required ? 'Language · 语言' : t.languageModal.title}
                </h2>
                {hideButtonNode}
              </div>
              {!required && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.languageModal.close}
                  className="btn-icon shrink-0"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              )}
            </div>
            {gridBody}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
