import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

interface BottomSheetProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  headerAction?: ReactNode;
  maxHeightClass?: string;
  closeLabel?: string;
  hideClose?: boolean;
}

const CLOSE_LABEL_BY_LANG: Record<string, string> = {
  zh: '关闭',
  en: 'Close',
  ja: '閉じる',
  fr: 'Fermer',
  es: 'Cerrar',
  de: 'Schließen',
};

function resolveFallbackCloseLabel(): string {
  if (typeof document === 'undefined') return 'Close';
  const code = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  return CLOSE_LABEL_BY_LANG[code] ?? 'Close';
}

const EASE_SHEET: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function BottomSheet({
  open,
  title,
  onClose,
  children,
  headerAction,
  maxHeightClass = 'max-h-[84dvh]',
  closeLabel,
  hideClose = false,
}: BottomSheetProps) {
  useEffect(() => {
    if (!open || hideClose) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, hideClose, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="sheet-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-end justify-center"
          style={{ backgroundColor: 'rgba(6, 6, 5, 0.58)' }}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={hideClose ? undefined : onClose}
        >
          <motion.div
            key="sheet-panel"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.28, ease: EASE_SHEET }}
            className={`flex w-full flex-col overflow-hidden rounded-t-[14px] ${maxHeightClass}`}
            style={{
              backgroundColor: 'var(--surface)',
              borderTop: '1px solid var(--line-strong)',
              boxShadow: 'inset 0 1px 0 var(--top-light), 0 -18px 44px rgba(0, 0, 0, 0.44)',
              paddingBottom: 'env(safe-area-inset-bottom)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-center pb-1 pt-2.5">
              <div
                className="h-1 w-10 rounded-full"
                style={{ backgroundColor: 'var(--line-strong)' }}
                aria-hidden="true"
              />
            </div>

            <div
              className="flex items-center justify-between gap-2 px-5 pb-3 pt-1"
              style={{ borderBottom: '1px solid var(--line)' }}
            >
              <div className="flex min-w-0 flex-wrap items-center gap-2.5">
                <h2 className="font-serif-editorial text-[19px] font-medium">{title}</h2>
                {headerAction}
              </div>
              {!hideClose && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={closeLabel ?? resolveFallbackCloseLabel()}
                  className="btn-icon shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
