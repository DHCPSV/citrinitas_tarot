import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { UI_TEXT, type AppLanguage } from '../i18n/translations';
import { BottomSheet } from './BottomSheet';

interface QuestionEditorModalProps {
  open: boolean;
  isMobile: boolean;
  language: AppLanguage;
  question: string;
  onChangeQuestion: (next: string) => void;
  onClose: () => void;
}

const EASE_ENTER: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function QuestionEditorModal({
  open,
  isMobile,
  language,
  question,
  onChangeQuestion,
  onClose,
}: QuestionEditorModalProps) {
  const t = UI_TEXT[language];
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (isMobile) {
    return (
      <BottomSheet open={open} title={t.table.editQuestionTitle} onClose={onClose}>
        <div className="space-y-4 p-4">
          <textarea
            ref={inputRef}
            value={question}
            onChange={(e) => onChangeQuestion(e.target.value)}
            placeholder={t.table.questionPlaceholder}
            rows={5}
            className="min-h-[168px] w-full resize-y rounded-[6px] p-3.5 font-serif-editorial text-[16.5px] leading-[1.7] outline-none placeholder:opacity-55"
            style={{
              backgroundColor: 'var(--surface-recessed)',
              color: 'var(--ink)',
              border: '1px solid var(--line-strong)',
            }}
          />
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono-tabular text-[12px]" style={{ color: 'var(--muted)' }}>
              {question.length} {t.table.charsUnit}
            </span>
            <div className="flex items-center gap-2">
              {question.length > 0 && (
                <button
                  type="button"
                  onClick={() => onChangeQuestion('')}
                  className="btn-secondary h-[36px] min-h-[36px] px-3 text-[13px]"
                >
                  {t.table.clearText}
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="btn-primary h-[36px] min-h-[36px] px-4 text-[13px]"
              >
                {t.table.done}
              </button>
            </div>
          </div>
        </div>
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
          style={{ backgroundColor: 'rgba(6, 10, 8, 0.66)' }}
          role="dialog"
          aria-modal="true"
          aria-label={t.table.editQuestionTitle}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 4 }}
            transition={{ duration: 0.2, ease: EASE_ENTER }}
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--line-strong)',
              boxShadow: 'inset 0 1px 0 var(--top-light), var(--card-shadow-lift)',
            }}
            className="w-full max-w-[560px] overflow-hidden rounded-[8px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between px-5 py-3.5"
              style={{ borderBottom: '1px solid var(--line)' }}
            >
              <h2 className="font-serif-editorial text-lg font-medium">
                {t.table.editQuestionTitle}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.inspector.close}
                className="btn-icon"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>
            <div className="space-y-4 p-5">
              <textarea
                ref={inputRef}
                value={question}
                onChange={(e) => onChangeQuestion(e.target.value)}
                placeholder={t.table.questionPlaceholder}
                rows={6}
                className="min-h-[200px] w-full resize-y rounded-[6px] p-4 font-serif-editorial text-[17px] leading-[1.75] outline-none placeholder:opacity-55"
                style={{
                  backgroundColor: 'var(--surface-recessed)',
                  color: 'var(--ink)',
                  border: '1px solid var(--line-strong)',
                }}
              />
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono-tabular text-[12px]" style={{ color: 'var(--muted)' }}>
                  {question.length} {t.table.charsUnit}
                </span>
                <div className="flex items-center gap-2">
                  {question.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onChangeQuestion('')}
                      className="btn-secondary h-[36px] min-h-[36px] px-3 text-[13px]"
                    >
                      {t.table.clearText}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-primary h-[36px] min-h-[36px] px-4 text-[13px]"
                  >
                    {t.table.done}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
