import { lazy, Suspense, useMemo, useState } from 'react';
import { ArrowLeft, Check, Copy, ExternalLink, Search, Trash2 } from 'lucide-react';
import { ElementGlyph, IconAiPrompt } from './AtelierIcons';
import { BUILTIN_SPREADS } from '../data/spreads';
import { getTraditionCard, TRADITION_MAP } from '../data/tarotSystems';
import {
  getLocalizedCardName,
  getLocalizedSlotLabel,
  getLocalizedSpreadName,
} from '../i18n/cardLocales';
import { LANGUAGE_OPTION_MAP, UI_TEXT } from '../i18n/translations';
import type {
  AppSettings,
  CustomDeckSkin,
  ElementType,
  OutcomeStatus,
  ReadingRecord,
  SpreadTemplate,
} from '../types/tarot';
import {
  buildAiPromptExport,
  buildReadingMarkdown,
  copyTextToClipboard,
} from '../utils/exportReading';
import { resolveCardFace } from './TarotCardView';
import { TarotPlateImage } from './TarotPlateImage';

const CardInspectorModal = lazy(() =>
  import('./CardInspectorModal').then((m) => ({ default: m.CardInspectorModal }))
);

interface JournalArchiveProps {
  isMobile: boolean;
  readings: ReadingRecord[];
  customSpreads: SpreadTemplate[];
  settings: AppSettings;
  activeCustomDeck: CustomDeckSkin | null;
  onUpdateReading: (record: ReadingRecord) => Promise<void>;
  onDeleteReading: (id: string) => Promise<void>;
  onOpenOnTable: (record: ReadingRecord) => void;
}

export function JournalArchive({
  isMobile,
  readings,
  customSpreads,
  settings,
  activeCustomDeck,
  onUpdateReading,
  onDeleteReading,
  onOpenOnTable,
}: JournalArchiveProps) {
  const lang = settings.language;
  const locale = LANGUAGE_OPTION_MAP[lang].htmlLang;
  const t = UI_TEXT[lang];

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<OutcomeStatus | 'all'>('all');
  const [selectedId, setSelectedId] = useState<string | null>(
    isMobile ? null : readings[0]?.id ?? null
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedAiId, setCopiedAiId] = useState<string | null>(null);
  const [confirmingDeleteId, setConfirmingDeleteId] = useState<string | null>(null);
  const [inspectCardIdx, setInspectCardIdx] = useState<number | null>(null);

  const outcomeLabels: Record<OutcomeStatus, string> = {
    pending: t.journal.pending,
    verified: t.journal.verified,
    partial: t.journal.partial,
    revised: t.journal.revised,
  };

  const allSpreads = useMemo(() => [...BUILTIN_SPREADS, ...customSpreads], [customSpreads]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return readings.filter((r) => {
      if (statusFilter !== 'all' && r.outcomeStatus !== statusFilter) return false;
      if (!q) return true;
      if (r.question.toLowerCase().includes(q)) return true;
      if (r.querent?.toLowerCase().includes(q)) return true;
      if (r.interpretation.toLowerCase().includes(q)) return true;
      if (r.outcomeReflection.toLowerCase().includes(q)) return true;
      if (r.tags.some((tg) => tg.toLowerCase().includes(q))) return true;
      return r.cards.some((p) => {
        const trad = r.traditionId ?? 'rws';
        const c = getTraditionCard(trad, p.cardId);
        if (!c) return false;
        const loc = getLocalizedCardName(c, trad, lang).toLowerCase();
        return loc.includes(q) || c.nameZh.toLowerCase().includes(q) || c.nameEn.toLowerCase().includes(q);
      });
    });
  }, [readings, query, statusFilter, lang]);

  const activeRecord = useMemo(() => {
    if (isMobile) {
      return selectedId ? filtered.find((r) => r.id === selectedId) ?? null : null;
    }
    return filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? null;
  }, [filtered, selectedId, isMobile]);

  const stats = useMemo(() => {
    const elCounts: Record<ElementType, number> = { fire: 0, water: 0, air: 0, earth: 0 };
    let totalCards = 0;
    for (const r of readings) {
      const trad = r.traditionId ?? 'rws';
      for (const p of r.cards) {
        const c = getTraditionCard(trad, p.cardId);
        if (!c) continue;
        totalCards += 1;
        elCounts[c.element] += 1;
      }
    }
    return { totalCards, elCounts };
  }, [readings]);

  const handleCopyMd = async (rec: ReadingRecord) => {
    const spread =
      allSpreads.find((s) => s.id === rec.spreadId) ?? {
        id: rec.spreadId,
        nameZh: rec.spreadNameZh,
        nameEn: rec.spreadNameEn,
        subtitle: '',
        description: '',
        cardCount: rec.cards.length,
        slots: [],
      };
    const md = buildReadingMarkdown({
      question: rec.question,
      querent: rec.querent,
      spread,
      cards: rec.cards,
      interpretation: rec.interpretation,
      traditionId: rec.traditionId ?? 'rws',
      createdAt: rec.createdAt,
      language: lang,
    });
    await copyTextToClipboard(md);
    setCopiedId(rec.id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const handleCopyAi = async (rec: ReadingRecord) => {
    const spread =
      allSpreads.find((s) => s.id === rec.spreadId) ?? {
        id: rec.spreadId,
        nameZh: rec.spreadNameZh,
        nameEn: rec.spreadNameEn,
        subtitle: '',
        description: '',
        cardCount: rec.cards.length,
        slots: [],
      };
    const prompt = buildAiPromptExport({
      question: rec.question,
      querent: rec.querent,
      spread,
      cards: rec.cards,
      interpretation: rec.interpretation,
      traditionId: rec.traditionId ?? 'rws',
      createdAt: rec.createdAt,
      language: lang,
    });
    await copyTextToClipboard(prompt);
    setCopiedAiId(rec.id);
    window.setTimeout(() => setCopiedAiId(null), 1800);
  };

  const renderDetail = (rec: ReadingRecord) => {
    const matchedSpread = allSpreads.find((s) => s.id === rec.spreadId);
    const recTradition = rec.traditionId ?? 'rws';
    const recDeckSkin = rec.deckSkinId ?? TRADITION_MAP[recTradition].defaultDeckSkinId;
    const recSpreadLabel = matchedSpread
      ? getLocalizedSpreadName(matchedSpread, lang)
      : lang === 'zh'
      ? rec.spreadNameZh
      : rec.spreadNameEn;
    return (
      <div className="flex h-full flex-col overflow-hidden">
        {isMobile && (
          <header
            className="flex shrink-0 items-center justify-between px-3 pb-2.5"
            style={{
              paddingTop: 'max(10px, env(safe-area-inset-top))',
              borderBottom: '1px solid var(--line)',
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="btn-ghost min-h-[40px] px-2.5 text-[14px]"
            >
              <ArrowLeft className="h-4 w-4" />
              {t.journal.back}
            </button>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleCopyAi(rec)}
                className="btn-secondary h-[36px] min-h-[36px] gap-1.5 px-2.5 text-[13px]"
              >
                {copiedAiId === rec.id ? <Check className="h-3.5 w-3.5 shrink-0" /> : <IconAiPrompt size={15} />}
                {copiedAiId === rec.id ? t.table.copied : t.table.copyForAiShort}
              </button>
              <button
                type="button"
                onClick={() => onOpenOnTable(rec)}
                className="btn-secondary h-[36px] min-h-[36px] gap-1.5 px-3 text-[13px]"
              >
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                {t.journal.openShort}
              </button>
              {confirmingDeleteId === rec.id ? (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      onDeleteReading(rec.id);
                      setConfirmingDeleteId(null);
                      setSelectedId(null);
                    }}
                    className="btn-secondary h-[36px] min-h-[36px] px-2.5 text-[12px]"
                    style={{ borderColor: 'var(--danger-line)', color: 'var(--danger)' }}
                  >
                    {t.journal.confirmDeleteShort}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingDeleteId(null)}
                    className="btn-ghost h-[36px] min-h-[36px] px-2 text-[12px]"
                  >
                    {t.journal.cancelDelete}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmingDeleteId(rec.id)}
                  aria-label={t.inspector.removeCard}
                  className="btn-icon"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          </header>
        )}

        <article className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto max-w-3xl space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[13px]" style={{ color: 'var(--muted)' }}>
                  <span className="font-mono-tabular">
                    {new Date(rec.createdAt).toLocaleString(locale)}
                  </span>
                  <span>·</span>
                  <span>{TRADITION_MAP[recTradition].name[lang]}</span>
                  <span>·</span>
                  <span>{recSpreadLabel}</span>
                  {rec.querent && (
                    <>
                      <span>·</span>
                      <span>{rec.querent}</span>
                    </>
                  )}
                </div>
                <h2 className="font-serif-editorial mt-2 text-2xl font-medium">{rec.question}</h2>
              </div>

              {!isMobile && (
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopyAi(rec)}
                    className="btn-secondary h-[36px] min-h-[36px] gap-1.5 px-3 text-[13px]"
                  >
                    {copiedAiId === rec.id ? <Check className="h-3.5 w-3.5 shrink-0" /> : <IconAiPrompt size={15} />}
                    {copiedAiId === rec.id ? t.table.copied : t.table.copyForAi}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenOnTable(rec)}
                    className="btn-secondary h-[36px] min-h-[36px] gap-1.5 px-3 text-[13px]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    {t.journal.openOnTable}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyMd(rec)}
                    className="btn-secondary h-[36px] min-h-[36px] gap-1.5 px-3 text-[13px]"
                  >
                    {copiedId === rec.id ? <Check className="h-3.5 w-3.5 shrink-0" /> : <Copy className="h-3.5 w-3.5 shrink-0" />}
                    {copiedId === rec.id ? t.table.copied : t.table.copyMd}
                  </button>
                  {confirmingDeleteId === rec.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteReading(rec.id);
                          setConfirmingDeleteId(null);
                        }}
                        className="btn-secondary h-[36px] min-h-[36px] px-3 text-[13px]"
                        style={{ borderColor: 'var(--danger-line)', color: 'var(--danger)' }}
                      >
                        {t.journal.confirmDeleteShort}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmingDeleteId(null)}
                        className="btn-ghost h-[36px] min-h-[36px] px-2.5 text-[13px]"
                      >
                        {t.journal.cancelDelete}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmingDeleteId(rec.id)}
                      aria-label={t.inspector.removeCard}
                      className="btn-icon"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Cards Strip — Fluid width so 360px phones never crowd */}
            <div
              className="grid grid-cols-3 gap-3 border-y py-5 sm:grid-cols-5"
              style={{ borderColor: 'var(--line)' }}
            >
              {rec.cards.map((placed, idx) => {
                const card = getTraditionCard(recTradition, placed.cardId);
                if (!card) return null;
                const face = resolveCardFace(card, recDeckSkin, activeCustomDeck, 'thumb');
                const slot = matchedSpread?.slots.find((s) => s.id === placed.slotId);
                const title =
                  placed.customLabel || getLocalizedSlotLabel(slot, lang, `#${idx + 1}`);
                const cardTitle = getLocalizedCardName(card, recTradition, lang);
                return (
                  <button
                    key={`${rec.id}-${placed.slotId}-${placed.cardId}`}
                    type="button"
                    onClick={() => setInspectCardIdx(idx)}
                    className="editorial-tile group flex flex-col items-center rounded-[5px] p-1 text-center"
                  >
                    <div
                      className="w-full max-w-[104px] overflow-hidden rounded-[4px] transition-transform duration-200 group-hover:scale-[1.03]"
                      style={{
                        aspectRatio: String(face.aspectRatio),
                        backgroundColor: face.paperGround,
                        border: '1px solid var(--card-edge)',
                        boxShadow: 'var(--card-shadow)',
                      }}
                    >
                      <TarotPlateImage
                        src={face.src}
                        alt={cardTitle}
                        paperGround={face.paperGround}
                        filterClass={face.filterClass}
                        showVellum={face.showVellum}
                        imgStyle={{ transform: placed.isReversed ? 'rotate(180deg)' : undefined }}
                        imgClassName="h-full w-full object-contain"
                        retryLabel={t.table.retryImage}
                      />
                    </div>
                    <div className="mt-1.5 text-[11.5px]" style={{ color: 'var(--muted)' }}>
                      {title}
                    </div>
                    <div className="line-clamp-2 text-[12.5px] font-medium leading-tight">
                      {cardTitle}
                      {placed.isReversed && (
                        <span className="ml-1 text-[11.5px]" style={{ color: 'var(--muted)' }}>
                          {t.table.reversedShort}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Verification / Outcome Chips Placed Right Below Cards for Instant Reach */}
            <section className="space-y-3">
              <h3 className="text-[13px] font-medium" style={{ color: 'var(--muted)' }}>
                {t.journal.reflectionTitle}
              </h3>

              <div className="flex flex-wrap gap-2">
                {(Object.keys(outcomeLabels) as OutcomeStatus[]).map((st) => {
                  const active = rec.outcomeStatus === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() =>
                        onUpdateReading({
                          ...rec,
                          outcomeStatus: st,
                          updatedAt: Date.now(),
                        })
                      }
                      className="touch-chip"
                      style={{
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-recessed)',
                        color: active ? 'var(--accent)' : 'var(--muted)',
                        border: `1px solid ${active ? 'var(--accent-line)' : 'var(--line)'}`,
                      }}
                    >
                      {outcomeLabels[st]}
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="space-y-2 border-t pt-5" style={{ borderColor: 'var(--line)' }}>
              <label
                htmlFor="journal-initial-notes"
                className="block text-[13px] font-medium"
                style={{ color: 'var(--muted)' }}
              >
                {t.journal.initialNotes}
              </label>
              <textarea
                id="journal-initial-notes"
                rows={4}
                value={rec.interpretation}
                onChange={(e) =>
                  onUpdateReading({
                    ...rec,
                    interpretation: e.target.value,
                    updatedAt: Date.now(),
                  })
                }
                placeholder={t.table.notesPlaceholder}
                className="font-book-prose w-full resize-y rounded-[4px] p-3 text-[14.5px] leading-relaxed"
                style={{
                  backgroundColor: 'var(--surface-recessed)',
                  color: 'var(--ink)',
                  border: '1px solid var(--line-strong)',
                }}
              />
            </section>

            <section className="space-y-2 border-t pt-5" style={{ borderColor: 'var(--line)' }}>
              <textarea
                rows={3}
                value={rec.outcomeReflection}
                onChange={(e) =>
                  onUpdateReading({
                    ...rec,
                    outcomeReflection: e.target.value,
                    updatedAt: Date.now(),
                  })
                }
                placeholder={t.journal.reflectionPlaceholder}
                className="w-full resize-y rounded-[4px] p-3 text-[14px] leading-relaxed"
                style={{
                  backgroundColor: 'var(--surface-recessed)',
                  color: 'var(--ink)',
                  border: '1px solid var(--line-strong)',
                }}
              />
            </section>
          </div>
        </article>

        {inspectCardIdx !== null && rec.cards[inspectCardIdx] && (() => {
          const placed = rec.cards[inspectCardIdx];
          const cardObj = getTraditionCard(recTradition, placed.cardId) ?? null;
          const slot = matchedSpread?.slots.find((s) => s.id === placed.slotId);
          return (
            <Suspense fallback={null}>
              <CardInspectorModal
                card={cardObj}
                traditionId={recTradition}
                isMobile={isMobile}
                language={lang}
                initialReversed={placed.isReversed}
                slotLabel={placed.customLabel || getLocalizedSlotLabel(slot, lang, `#${inspectCardIdx + 1}`)}
                slotNote={placed.note}
                isCrossing={placed.rotation === 90}
                deckSkinId={recDeckSkin}
                customDeck={activeCustomDeck}
                backStyle={settings.cardBackStyle}
                pageIndicator={
                  rec.cards.length > 1 ? `${inspectCardIdx + 1} / ${rec.cards.length}` : undefined
                }
                onPrevCard={
                  inspectCardIdx > 0 ? () => setInspectCardIdx(inspectCardIdx - 1) : undefined
                }
                onNextCard={
                  inspectCardIdx < rec.cards.length - 1
                    ? () => setInspectCardIdx(inspectCardIdx + 1)
                    : undefined
                }
                onClose={() => setInspectCardIdx(null)}
              />
            </Suspense>
          );
        })()}
      </div>
    );
  };

  if (isMobile && activeRecord) {
    return renderDetail(activeRecord);
  }

  if (readings.length === 0) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif-editorial text-2xl font-medium">{t.journal.title}</h1>
        <p className="mt-3 text-[15px]" style={{ color: 'var(--ink-secondary)' }}>
          {t.journal.emptyAll}
        </p>
        <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed" style={{ color: 'var(--muted)' }}>
          {t.journal.emptyDesktopHint}
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full overflow-hidden">
      <aside
        className={`flex h-full flex-col ${
          isMobile ? 'w-full overflow-y-auto overscroll-contain' : 'w-[356px] shrink-0 overflow-hidden'
        }`}
        style={{
          backgroundColor: 'var(--surface)',
          borderRight: isMobile ? 'none' : '1px solid var(--line)',
        }}
      >
        <div
          className={`space-y-3 px-4 pb-3 ${isMobile ? 'shrink-0' : ''}`}
          style={{
            paddingTop: isMobile ? 'max(14px, env(safe-area-inset-top))' : '16px',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <div className="flex items-baseline justify-between">
            <h1 className="font-serif-editorial text-2xl font-medium">{t.journal.title}</h1>
            <span className="font-mono-tabular text-[12px]" style={{ color: 'var(--muted)' }}>
              {readings.length} {t.journal.countUnit}
            </span>
          </div>

          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--muted)' }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.journal.searchPlaceholder}
              className="h-10 w-full rounded-[4px] pl-9 pr-3 text-[14px]"
              style={{
                backgroundColor: 'var(--surface-recessed)',
                color: 'var(--ink)',
                border: '1px solid var(--line-strong)',
              }}
            />
          </div>

          {/* Touch-Friendly Status Filter Chips — single clean row on 356px desktop sidebar */}
          <div className="no-scrollbar flex flex-nowrap gap-1 overflow-x-auto sm:flex-wrap">
            {(['all', 'pending', 'verified', 'partial', 'revised'] as const).map((st) => {
              const active = statusFilter === st;
              const label = st === 'all' ? t.journal.allStatuses : outcomeLabels[st];
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className="touch-chip min-h-[32px] px-2.5 text-[12px]"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--muted)',
                    border: `1px solid ${active ? 'var(--accent-line)' : 'var(--line)'}`,
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {stats.totalCards > 0 && (
            <div className="flex items-center justify-between text-[12px]" style={{ color: 'var(--muted)' }}>
              {(['fire', 'water', 'air', 'earth'] as ElementType[]).map((el) => (
                <span key={el} className="inline-flex items-center gap-1 font-mono-tabular">
                  <ElementGlyph element={el} size={11} />
                  <span>
                    {t.elements[el]} {Math.round((stats.elCounts[el] / stats.totalCards) * 100)}%
                  </span>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className={isMobile ? 'shrink-0' : 'flex-1 overflow-y-auto'}>
          {filtered.length === 0 ? (
            <div className="px-6 py-16 text-center text-[14px]" style={{ color: 'var(--muted)' }}>
              {readings.length === 0 ? t.journal.emptyAll : t.journal.emptyFiltered}
            </div>
          ) : (
            <ul className="divide-y" style={{ borderColor: 'var(--line)' }}>
              {filtered.map((rec) => {
                const active = !isMobile && activeRecord?.id === rec.id;
                return (
                  <li key={rec.id} style={{ borderColor: 'var(--line)' }}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(rec.id)}
                      className="w-full px-4 py-4 text-left transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--surface-elevated)' : 'transparent',
                      }}
                    >
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="font-mono-tabular" style={{ color: 'var(--muted)' }}>
                          {new Date(rec.createdAt).toLocaleDateString(locale)}
                        </span>
                        <span
                          style={{
                            color:
                              rec.outcomeStatus === 'verified' ? 'var(--accent)' : 'var(--muted)',
                          }}
                        >
                          {outcomeLabels[rec.outcomeStatus]}
                        </span>
                      </div>
                      <div className="mt-1 line-clamp-1 text-[15px] font-medium">
                        {rec.question}
                      </div>
                      <div className="mt-1 text-[12px]" style={{ color: 'var(--muted)' }}>
                        {(() => {
                          const sp = allSpreads.find((s) => s.id === rec.spreadId);
                          return sp
                            ? getLocalizedSpreadName(sp, lang)
                            : lang === 'zh'
                            ? rec.spreadNameZh
                            : rec.spreadNameEn;
                        })()}{' '}
                        · {rec.cards.length} {t.studio.cardsUnit}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>

      {!isMobile && (
        <div className="min-w-0 flex-1 overflow-hidden">
          {activeRecord ? (
            renderDetail(activeRecord)
          ) : (
            <div
              className="flex h-full items-center justify-center text-[14px]"
              style={{ color: 'var(--muted)' }}
            >
              {t.journal.emptyDesktopHint}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
