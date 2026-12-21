import { useEffect, useRef, useState } from 'react';
import { Plus, RotateCw, Trash2, X } from 'lucide-react';
import { UI_TEXT, type AppLanguage } from '../i18n/translations';
import type { SpreadSlot, SpreadTemplate } from '../types/tarot';

interface SpreadEditorModalProps {
  open: boolean;
  language: AppLanguage;
  initialSpread?: SpreadTemplate | null;
  onSave: (spread: SpreadTemplate) => Promise<void>;
  onClose: () => void;
}

export function SpreadEditorModal({
  open,
  language,
  initialSpread,
  onSave,
  onClose,
}: SpreadEditorModalProps) {
  const t = UI_TEXT[language];
  const [nameZh, setNameZh] = useState('');
  const [description, setDescription] = useState('');
  const [slots, setSlots] = useState<SpreadSlot[]>([]);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    slotId: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    if (initialSpread) {
      setNameZh(initialSpread.nameZh);
      setDescription(initialSpread.description);
      setSlots(initialSpread.slots.map((s) => ({ ...s })));
      setSelectedSlotId(initialSpread.slots[0]?.id ?? null);
    } else {
      const prefix = t.spreadEditor.slotPrefix;
      const defaults: SpreadSlot[] = [
        { id: 'slot-1', order: 1, label: `${prefix} 1`, labelEn: `${prefix} 1`, description: '', x: 28, y: 50, rotation: 0, zIndex: 1 },
        { id: 'slot-2', order: 2, label: `${prefix} 2`, labelEn: `${prefix} 2`, description: '', x: 50, y: 50, rotation: 0, zIndex: 2 },
        { id: 'slot-3', order: 3, label: `${prefix} 3`, labelEn: `${prefix} 3`, description: '', x: 72, y: 50, rotation: 0, zIndex: 3 },
      ];
      setNameZh('');
      setDescription('');
      setSlots(defaults);
      setSelectedSlotId('slot-1');
    }
  }, [open, initialSpread, t.spreadEditor.slotPrefix]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const selectedSlot = slots.find((s) => s.id === selectedSlotId) ?? null;

  const addSlot = (x = 50, y = 50) => {
    const order = slots.length + 1;
    const id = `slot-${Date.now()}-${order}`;
    const next: SpreadSlot = {
      id,
      order,
      label: `${t.spreadEditor.slotPrefix} ${order}`,
      labelEn: `${t.spreadEditor.slotPrefix} ${order}`,
      description: '',
      x,
      y,
      rotation: 0,
      zIndex: order,
    };
    setSlots((prev) => [...prev, next]);
    setSelectedSlotId(id);
  };

  const removeSlot = (id: string) => {
    setSlots((prev) => {
      const next = prev
        .filter((s) => s.id !== id)
        .map((s, idx) => ({ ...s, order: idx + 1, zIndex: idx + 1 }));
      if (selectedSlotId === id) setSelectedSlotId(next[0]?.id ?? null);
      return next;
    });
  };

  const updateSelected = (patch: Partial<SpreadSlot>) => {
    if (!selectedSlotId) return;
    setSlots((prev) => prev.map((s) => (s.id === selectedSlotId ? { ...s, ...patch } : s)));
  };

  const handlePointerDown = (e: React.PointerEvent, slot: SpreadSlot) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setSelectedSlotId(slot.id);
    dragRef.current = {
      slotId: slot.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: slot.x,
      origY: slot.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    const box = canvasRef.current;
    if (!d || !box) return;
    const rect = box.getBoundingClientRect();
    const nx = Math.max(10, Math.min(90, Math.round(d.origX + ((e.clientX - d.startX) / rect.width) * 100)));
    const ny = Math.max(12, Math.min(88, Math.round(d.origY + ((e.clientY - d.startY) / rect.height) * 100)));
    setSlots((prev) => prev.map((s) => (s.id === d.slotId ? { ...s, x: nx, y: ny } : s)));
  };

  const handleSave = async () => {
    if (!nameZh.trim() || slots.length === 0) return;
    const spread: SpreadTemplate = {
      id: initialSpread?.id ?? `custom-${Date.now()}`,
      nameZh: nameZh.trim(),
      nameEn: nameZh.trim(),
      subtitle: `${slots.length} ${t.studio.cardsUnit}`,
      description: description.trim() || t.spreadEditor.newTitle,
      cardCount: slots.length,
      isCustom: true,
      slots,
    };
    await onSave(spread);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      style={{ backgroundColor: 'rgba(6, 6, 5, 0.72)' }}
      role="dialog"
      aria-modal="true"
      aria-label={initialSpread ? t.spreadEditor.editTitle : t.spreadEditor.newTitle}
      onClick={onClose}
    >
      <div
        className="flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-[8px]"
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
          <h2 className="font-serif-editorial text-xl font-medium">
            {initialSpread ? t.spreadEditor.editTitle : t.spreadEditor.newTitle}
          </h2>
          <button type="button" onClick={onClose} aria-label={t.inspector.close} className="btn-icon">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-[1fr_296px]">
          <div className="flex flex-col p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2 text-[13px]" style={{ color: 'var(--muted)' }}>
              <span>{t.spreadEditor.hint}</span>
              <button
                type="button"
                onClick={() => addSlot(50, 50)}
                className="btn-secondary min-h-[36px] px-3 text-[13px]"
              >
                <Plus className="h-3.5 w-3.5" />
                {t.spreadEditor.addSlot}
              </button>
            </div>

            <div
              ref={canvasRef}
              onClick={(e) => {
                if (e.target !== canvasRef.current) return;
                const rect = canvasRef.current.getBoundingClientRect();
                const x = Math.max(12, Math.min(88, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
                const y = Math.max(14, Math.min(86, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
                addSlot(x, y);
              }}
              className="relative min-h-[340px] flex-1 cursor-crosshair overflow-hidden rounded-[6px] sm:min-h-[420px]"
              style={{
                backgroundColor: 'var(--table-ground)',
                border: '1px solid var(--line)',
                backgroundImage: 'radial-gradient(circle, var(--line) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            >
              {slots.map((slot) => {
                const active = slot.id === selectedSlotId;
                return (
                  <div
                    key={slot.id}
                    onPointerDown={(e) => handlePointerDown(e, slot)}
                    onPointerMove={handlePointerMove}
                    onPointerUp={() => {
                      dragRef.current = null;
                    }}
                    style={{
                      left: `${slot.x}%`,
                      top: `${slot.y}%`,
                      zIndex: active ? 20 : slot.order,
                      transform: `translate(-50%, -50%) rotate(${slot.rotation ?? 0}deg)`,
                      border: active ? '1.5px solid var(--accent)' : '1px dashed var(--line-strong)',
                      backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
                      touchAction: 'none',
                    }}
                    className="absolute flex aspect-[3/5] w-[62px] cursor-grab flex-col items-center justify-center rounded-[4px] p-1 text-center active:cursor-grabbing sm:w-[70px]"
                  >
                    <div
                      style={slot.rotation === 90 ? { transform: 'rotate(-90deg)' } : undefined}
                      className="flex flex-col items-center"
                    >
                      <span className="font-mono-tabular text-[12px]" style={{ color: 'var(--accent)' }}>
                        {String(slot.order).padStart(2, '0')}
                      </span>
                      <span className="mt-0.5 line-clamp-2 text-[12px] leading-tight">{slot.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className="flex flex-col justify-between gap-5 p-4 sm:p-5"
            style={{ borderLeft: '1px solid var(--line)', borderTop: '1px solid var(--line)' }}
          >
            <div className="space-y-4">
              <div>
                <label className="block text-[13px]" style={{ color: 'var(--muted)' }}>
                  {t.spreadEditor.nameLabel}
                </label>
                <input
                  type="text"
                  value={nameZh}
                  onChange={(e) => setNameZh(e.target.value)}
                  placeholder={t.spreadEditor.namePlaceholder}
                  className="mt-1.5 h-10 w-full rounded-[4px] px-3 text-[14px]"
                  style={{
                    backgroundColor: 'var(--surface-recessed)',
                    color: 'var(--ink)',
                    border: '1px solid var(--line-strong)',
                  }}
                />
              </div>

              <div>
                <label className="block text-[13px]" style={{ color: 'var(--muted)' }}>
                  {t.spreadEditor.descLabel}
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t.spreadEditor.descPlaceholder}
                  className="mt-1.5 h-10 w-full rounded-[4px] px-3 text-[14px]"
                  style={{
                    backgroundColor: 'var(--surface-recessed)',
                    color: 'var(--ink)',
                    border: '1px solid var(--line)',
                  }}
                />
              </div>

              {selectedSlot && (
                <div className="space-y-3 border-t pt-4" style={{ borderColor: 'var(--line)' }}>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-medium" style={{ color: 'var(--accent)' }}>
                      {t.spreadEditor.slotPrefix} {String(selectedSlot.order).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateSelected({ rotation: selectedSlot.rotation === 90 ? 0 : 90 })
                        }
                        className="btn-secondary min-h-[34px] px-2.5 text-[12px]"
                      >
                        <RotateCw className="h-3.5 w-3.5" />
                        {selectedSlot.rotation === 90
                          ? t.spreadEditor.rotateVertical
                          : t.spreadEditor.rotateHorizontal}
                      </button>
                      <button
                        type="button"
                        disabled={slots.length <= 1}
                        onClick={() => removeSlot(selectedSlot.id)}
                        aria-label={t.inspector.removeCard}
                        className="btn-icon h-9 w-9"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px]" style={{ color: 'var(--muted)' }}>
                      {t.spreadEditor.slotTitleLabel}
                    </label>
                    <input
                      type="text"
                      value={selectedSlot.label}
                      onChange={(e) =>
                        updateSelected({ label: e.target.value, labelEn: e.target.value })
                      }
                      className="mt-1 h-10 w-full rounded-[4px] px-3 text-[14px]"
                      style={{
                        backgroundColor: 'var(--surface-recessed)',
                        color: 'var(--ink)',
                        border: '1px solid var(--line-strong)',
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-[13px]" style={{ color: 'var(--muted)' }}>
                      {t.spreadEditor.slotDescLabel}
                    </label>
                    <input
                      type="text"
                      value={selectedSlot.description}
                      onChange={(e) => updateSelected({ description: e.target.value })}
                      placeholder={t.spreadEditor.slotDescPlaceholder}
                      className="mt-1 h-10 w-full rounded-[4px] px-3 text-[14px]"
                      style={{
                        backgroundColor: 'var(--surface-recessed)',
                        color: 'var(--ink)',
                        border: '1px solid var(--line)',
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 border-t pt-4" style={{ borderColor: 'var(--line)' }}>
              <button type="button" onClick={onClose} className="btn-ghost">
                {t.spreadEditor.cancel}
              </button>
              <button
                type="button"
                disabled={!nameZh.trim() || slots.length === 0}
                onClick={handleSave}
                className="btn-primary"
              >
                {t.spreadEditor.save} ({slots.length})
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
