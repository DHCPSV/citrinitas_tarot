import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import {
  getTraditionDeck,
  TAROT_TRADITIONS,
  TRADITION_MAP,
} from '../data/tarotSystems';
import {
  getLocalizedAstrology,
  getLocalizedCardName,
  getLocalizedRank,
  getLocalizedSuitName,
} from '../i18n/cardLocales';
import { UI_TEXT } from '../i18n/translations';
import type {
  AppSettings,
  CustomDeckSkin,
  ElementType,
  SuitType,
  TarotCard,
  TarotTraditionId,
} from '../types/tarot';
import { ElementGlyph } from './AtelierIcons';
import { BottomSheet } from './BottomSheet';
import { resolveCardFace } from './TarotCardView';
import { TarotPlateImage } from './TarotPlateImage';

const CardInspectorModal = lazy(() =>
  import('./CardInspectorModal').then((m) => ({ default: m.CardInspectorModal }))
);

interface CompendiumAtlasProps {
  isMobile: boolean;
  settings: AppSettings;
  activeCustomDeck: CustomDeckSkin | null;
}

export function CompendiumAtlas({
  isMobile,
  settings,
  activeCustomDeck,
}: CompendiumAtlasProps) {
  const lang = settings.language;
  const t = UI_TEXT[lang];
  const [browseTradition, setBrowseTradition] = useState<TarotTraditionId>(settings.traditionId);
  const [query, setQuery] = useState('');
  const [suit, setSuit] = useState<SuitType | 'all'>('all');
  const [element, setElement] = useState<ElementType | 'all'>('all');
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  const hasCustomFilter = browseTradition !== settings.traditionId || element !== 'all';

  useEffect(() => {
    setBrowseTradition(settings.traditionId);
  }, [settings.traditionId]);

  const previewDeckSkinId =
    browseTradition === settings.traditionId
      ? settings.deckSkinId
      : TRADITION_MAP[browseTradition].defaultDeckSkinId;
  const previewCustomDeck =
    browseTradition === settings.traditionId ? activeCustomDeck : null;

  const suitTabs: { id: SuitType | 'all'; label: string }[] = [
    { id: 'all', label: t.compendium.allCards },
    { id: 'major', label: t.picker.major },
    { id: 'wands', label: getLocalizedSuitName('wands', lang, browseTradition) },
    { id: 'cups', label: getLocalizedSuitName('cups', lang, browseTradition) },
    { id: 'swords', label: getLocalizedSuitName('swords', lang, browseTradition) },
    { id: 'pentacles', label: getLocalizedSuitName('pentacles', lang, browseTradition) },
  ];

  const elementChips: { id: ElementType | 'all'; label: string; el?: ElementType }[] = [
    { id: 'all', label: t.picker.all },
    { id: 'fire', label: t.elements.fire, el: 'fire' },
    { id: 'water', label: t.elements.water, el: 'water' },
    { id: 'air', label: t.elements.air, el: 'air' },
    { id: 'earth', label: t.elements.earth, el: 'earth' },
  ];

  const cards = useMemo(() => {
    const deck = getTraditionDeck(browseTradition);
    const q = query.trim().toLowerCase();
    return deck.filter((c) => {
      if (suit !== 'all' && c.suit !== suit) return false;
      if (element !== 'all' && c.element !== element) return false;
      if (!q) return true;
      const locName = getLocalizedCardName(c, browseTradition, lang).toLowerCase();
      const locAstro = getLocalizedAstrology(c.astrology, lang).toLowerCase();
      return (
        locName.includes(q) ||
        locAstro.includes(q) ||
        c.nameZh.toLowerCase().includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.roman.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q)
      );
    });
  }, [browseTradition, lang, query, suit, element]);

  const selectedIndex = selectedCard ? cards.findIndex((c) => c.id === selectedCard.id) : -1;

  if (isMobile) {
    return (
      <div className="flex h-full flex-col overflow-hidden">
        {/* Slim Fixed Top Bar (~48px): Title + Search + Filter Trigger */}
        <header
          className="flex shrink-0 items-center gap-2 px-3.5 pb-2"
          style={{
            paddingTop: 'max(8px, env(safe-area-inset-top))',
            borderBottom: '1px solid var(--line)',
            backgroundColor: 'var(--bg)',
          }}
        >
          <div className="flex shrink-0 items-baseline gap-1.5">
            <h1 className="font-serif-editorial text-[17px] font-medium leading-none">
              {t.compendium.title}
            </h1>
            {cards.length < 78 && (
              <span className="font-mono-tabular text-[11px]" style={{ color: 'var(--accent)' }}>
                {cards.length}
              </span>
            )}
          </div>

          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
              style={{ color: 'var(--muted)' }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.compendium.searchPlaceholder}
              className="h-9 w-full rounded-[4px] pl-8 pr-2.5 text-[13px]"
              style={{
                backgroundColor: 'var(--surface-recessed)',
                color: 'var(--ink)',
                border: '1px solid var(--line-strong)',
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => setFilterSheetOpen(true)}
            aria-label={t.compendium.filterLabel}
            title={t.compendium.filterLabel}
            className="btn-secondary relative h-9 min-h-[36px] shrink-0 gap-1.5 px-2.5 text-[12px]"
            style={
              hasCustomFilter
                ? { borderColor: 'var(--accent-line)', color: 'var(--accent)' }
                : undefined
            }
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>{t.compendium.filterLabel}</span>
            {hasCustomFilter && (
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            )}
          </button>
        </header>

        {/* Single Clean Horizontal Suit Strip (Zero Duplicate "All" Pills!) */}
        <div
          className="no-scrollbar flex shrink-0 flex-nowrap items-center gap-1.5 overflow-x-auto px-3.5 py-2"
          style={{
            borderBottom: '1px solid var(--line)',
            backgroundColor: 'var(--bg)',
          }}
        >
          {suitTabs.map((tab) => {
            const active = suit === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSuit(tab.id)}
                className="touch-chip min-h-[34px] px-3 text-[12px]"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                  color: active ? 'var(--accent)' : 'var(--muted)',
                  border: `1px solid ${active ? 'var(--accent-line)' : 'var(--line)'}`,
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Dedicated Full-Screen Scrollable 3-Column Card Grid */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-3.5 py-3">
          <div
            className={`grid ${
              settings.uiScale === 'large' ? 'grid-cols-2 gap-3' : 'grid-cols-3 gap-2.5'
            }`}
          >
            {cards.map((card) => {
              const face = resolveCardFace(card, previewDeckSkinId, previewCustomDeck, 'thumb');
              const cardTitle = getLocalizedCardName(card, browseTradition, lang);
              return (
                <button
                  key={`${browseTradition}-${card.id}`}
                  type="button"
                  onClick={() => setSelectedCard(card)}
                  className="compendium-card-tile editorial-tile group flex flex-col text-left"
                >
                  <div
                    className="relative w-full overflow-hidden rounded-[4px]"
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
                      imgClassName="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.025]"
                      retryLabel={t.table.retryImage}
                    />
                    <div className="rws-card-bevel pointer-events-none absolute inset-0" />
                  </div>
                  <div className="mt-1.5 px-0.5">
                    <div
                      className={`line-clamp-2 font-serif-editorial font-medium leading-[1.25] ${
                        settings.uiScale === 'large' ? 'text-[14px]' : 'text-[12px]'
                      }`}
                    >
                      {cardTitle}
                    </div>
                    <div className="truncate font-mono-tabular text-[10.5px]" style={{ color: 'var(--muted)' }}>
                      {card.arcana === 'major'
                        ? card.roman
                        : `${getLocalizedSuitName(card.suit, lang, browseTradition)} ${getLocalizedRank(card.roman, lang)}`}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <BottomSheet
          open={filterSheetOpen}
          title={t.compendium.filterLabel}
          onClose={() => setFilterSheetOpen(false)}
        >
          <div className="space-y-5 px-4 pb-6 pt-4">
            <div>
              <div className="mb-2 text-[12.5px] font-medium" style={{ color: 'var(--muted)' }}>
                {t.compendium.traditionFilter}
              </div>
              <div className="flex flex-wrap gap-2">
                {TAROT_TRADITIONS.map((tr) => {
                  const active = browseTradition === tr.id;
                  return (
                    <button
                      key={tr.id}
                      type="button"
                      onClick={() => {
                        setBrowseTradition(tr.id);
                        setSelectedCard(null);
                      }}
                      className="touch-chip min-h-[38px] px-3 text-[13px]"
                      style={{
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-recessed)',
                        color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                        border: `1px solid ${active ? 'var(--accent-line)' : 'var(--line)'}`,
                      }}
                    >
                      {tr.name[lang]} · {tr.year}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-2 text-[12.5px] font-medium" style={{ color: 'var(--muted)' }}>
                {t.compendium.elementFilter}
              </div>
              <div className="flex flex-wrap gap-2">
                {elementChips.map((chip) => {
                  const active = element === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => setElement(chip.id)}
                      className="touch-chip min-h-[38px] gap-1.5 px-3 text-[13px]"
                      style={{
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-recessed)',
                        color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                        border: `1px solid ${active ? 'var(--accent-line)' : 'var(--line)'}`,
                      }}
                    >
                      {chip.el && <ElementGlyph element={chip.el} size={13} />}
                      <span>{chip.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  setBrowseTradition(settings.traditionId);
                  setElement('all');
                  setSuit('all');
                }}
                className="btn-secondary h-[40px] min-h-[40px] flex-1 text-[13px]"
              >
                {t.compendium.resetFilters}
              </button>
              <button
                type="button"
                onClick={() => setFilterSheetOpen(false)}
                className="btn-primary h-[40px] min-h-[40px] flex-1 text-[13px]"
              >
                {t.table.done}
              </button>
            </div>
          </div>
        </BottomSheet>

        {selectedCard && (
          <Suspense fallback={null}>
            <CardInspectorModal
              card={selectedCard}
              traditionId={browseTradition}
              isMobile={isMobile}
              language={lang}
              deckSkinId={previewDeckSkinId}
              customDeck={previewCustomDeck}
              backStyle={settings.cardBackStyle}
              pageIndicator={
                selectedIndex >= 0 && cards.length > 1
                  ? `${selectedIndex + 1} / ${cards.length}`
                  : undefined
              }
              onPrevCard={selectedIndex > 0 ? () => setSelectedCard(cards[selectedIndex - 1]) : undefined}
              onNextCard={
                selectedIndex >= 0 && selectedIndex < cards.length - 1
                  ? () => setSelectedCard(cards[selectedIndex + 1])
                  : undefined
              }
              onClose={() => setSelectedCard(null)}
            />
          </Suspense>
        )}
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <header
        className="shrink-0 px-4 pb-3.5 sm:px-7"
        style={{
          paddingTop: isMobile ? 'max(14px, env(safe-area-inset-top))' : '18px',
          borderBottom: '1px solid var(--line)',
          backgroundColor: 'var(--bg)',
        }}
      >
        <div className="mx-auto w-full max-w-[1320px] space-y-3">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-baseline gap-2.5">
              <h1 className="font-serif-editorial text-2xl font-medium">{t.compendium.title}</h1>
              {cards.length < 78 && (
                <span className="font-mono-tabular text-[12px]" style={{ color: 'var(--muted)' }}>
                  {cards.length}
                </span>
              )}
            </div>

            {/* Clean 3-Tradition Reference Switcher */}
            <div className="flex flex-wrap gap-1.5">
              {TAROT_TRADITIONS.map((tr) => {
                const active = browseTradition === tr.id;
                return (
                  <button
                    key={tr.id}
                    type="button"
                    onClick={() => {
                      setBrowseTradition(tr.id);
                      setSelectedCard(null);
                    }}
                    className="touch-chip min-h-[32px] px-2.5 text-[12px]"
                    style={{
                      backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
                      color: active ? 'var(--accent)' : 'var(--muted)',
                      border: `1px solid ${active ? 'var(--accent-line)' : 'var(--line)'}`,
                    }}
                  >
                    {tr.name[lang]} · {tr.year}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--muted)' }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.compendium.searchPlaceholder}
              className="h-10 w-full rounded-[4px] pl-9 pr-3 text-[14px]"
              style={{
                backgroundColor: 'var(--surface-recessed)',
                color: 'var(--ink)',
                border: '1px solid var(--line-strong)',
              }}
            />
          </div>
        </div>

        {/* Stacks cleanly below xl (1280px) AND wraps gracefully on narrow widths — zero edge clipping! */}
        <div className="flex flex-col gap-2 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {suitTabs.map((tab) => {
              const active = suit === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSuit(tab.id)}
                  className="touch-chip"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--muted)',
                    border: `1px solid ${active ? 'var(--accent-line)' : 'var(--line)'}`,
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {elementChips.map((chip) => {
              const active = element === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setElement(chip.id)}
                  className="touch-chip gap-1.5"
                  style={{
                    backgroundColor: active ? 'var(--surface-elevated)' : 'transparent',
                    color: active ? 'var(--ink)' : 'var(--muted)',
                    border: `1px solid ${active ? 'var(--line-strong)' : 'var(--line)'}`,
                  }}
                >
                  {chip.el && <ElementGlyph element={chip.el} size={12} />}
                  <span>{chip.label}</span>
                </button>
              );
            })}
          </div>
        </div>
        </div>
      </header>

      {/* Scrollable Fine-Press Archival Print Grid (Centered Max-Width for Ultrawide Monitors) */}
      <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-7">
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7">
          {cards.map((card) => {
            const face = resolveCardFace(card, previewDeckSkinId, previewCustomDeck, 'thumb');
            const cardTitle = getLocalizedCardName(card, browseTradition, lang);
            return (
              <button
                key={`${browseTradition}-${card.id}`}
                type="button"
                onClick={() => setSelectedCard(card)}
                className="compendium-card-tile editorial-tile group flex flex-col text-left"
              >
                <div
                  className="relative w-full overflow-hidden rounded-[4px]"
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
                    imgClassName="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.025]"
                    retryLabel={t.table.retryImage}
                  />
                  <div className="rws-card-bevel pointer-events-none absolute inset-0" />
                </div>
                <div className="mt-2.5 px-0.5">
                  <div className="line-clamp-2 font-serif-editorial text-[15px] font-medium leading-snug">
                    {cardTitle}
                  </div>
                  <div className="truncate font-mono-tabular text-[11px]" style={{ color: 'var(--muted)' }}>
                    {card.arcana === 'major'
                      ? card.roman
                      : `${getLocalizedSuitName(card.suit, lang, browseTradition)} ${getLocalizedRank(card.roman, lang)}`}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {selectedCard && (
        <Suspense fallback={null}>
          <CardInspectorModal
            card={selectedCard}
            traditionId={browseTradition}
            isMobile={isMobile}
            language={lang}
            deckSkinId={previewDeckSkinId}
            customDeck={previewCustomDeck}
            backStyle={settings.cardBackStyle}
            pageIndicator={
              selectedIndex >= 0 && cards.length > 1
                ? `${selectedIndex + 1} / ${cards.length}`
                : undefined
            }
            onPrevCard={selectedIndex > 0 ? () => setSelectedCard(cards[selectedIndex - 1]) : undefined}
            onNextCard={
              selectedIndex >= 0 && selectedIndex < cards.length - 1
                ? () => setSelectedCard(cards[selectedIndex + 1])
                : undefined
            }
            onClose={() => setSelectedCard(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
