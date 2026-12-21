import { lazy, Suspense, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Compass,
  Download,
  Edit3,
  Globe,
  ImagePlus,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { APP_SKINS, CARD_BACK_OPTIONS } from '../data/skins';
import {
  ALL_BUILTIN_EDITIONS,
  getDeckAspectRatio,
  getDeckPaperGround,
  getTraditionCard,
  getTraditionDeck,
  TRADITION_MAP,
} from '../data/tarotSystems';
import {
  compressImageFileToDataUrl,
  exportFullBackup,
  importFullBackup,
  type BackupPayload,
} from '../db/storage';
import { getLocalizedCardName, getLocalizedColophon } from '../i18n/cardLocales';
import { LANGUAGE_OPTION_MAP, UI_TEXT } from '../i18n/translations';
import type {
  AppSettings,
  BuiltinDeckSkinId,
  CustomDeckSkin,
  SpreadTemplate,
  TarotTraditionId,
  UiScale,
} from '../types/tarot';
import { isNativeApp } from '../utils/platform';
import { ONBOARDING_COPY } from './OnboardingGuideModal';
import { TactileSwitch } from './TactileSwitch';
import { TarotCardView } from './TarotCardView';
import { TarotPlateImage } from './TarotPlateImage';

const PhysicalCardPickerModal = lazy(() =>
  import('./PhysicalCardPickerModal').then((m) => ({ default: m.PhysicalCardPickerModal }))
);
const SpreadEditorModal = lazy(() =>
  import('./SpreadEditorModal').then((m) => ({ default: m.SpreadEditorModal }))
);

interface StudioViewProps {
  isMobile: boolean;
  isStandalonePwa: boolean;
  settings: AppSettings;
  customDecks: CustomDeckSkin[];
  customSpreads: SpreadTemplate[];
  onChangeSettings: (next: AppSettings) => Promise<void>;
  onChangeTradition: (traditionId: TarotTraditionId, deckSkinId: BuiltinDeckSkinId) => Promise<void>;
  onOpenLanguageModal: () => void;
  onOpenTinCabinet?: () => void;
  onReplayOnboarding?: () => void;
  onSaveCustomDeck: (deck: CustomDeckSkin) => Promise<void>;
  onDeleteCustomDeck: (id: string) => Promise<void>;
  onSaveCustomSpread: (spread: SpreadTemplate) => Promise<void>;
  onDeleteCustomSpread: (id: string) => Promise<void>;
  onRefreshAll: () => Promise<void>;
}

export function StudioView({
  isMobile,
  isStandalonePwa,
  settings,
  customDecks,
  customSpreads,
  onChangeSettings,
  onOpenLanguageModal,
  onOpenTinCabinet,
  onReplayOnboarding,
  onSaveCustomDeck,
  onDeleteCustomDeck,
  onSaveCustomSpread,
  onDeleteCustomSpread,
  onRefreshAll,
}: StudioViewProps) {
  const lang = settings.language;
  const t = UI_TEXT[lang];
  const langOpt = LANGUAGE_OPTION_MAP[lang];
  const activeTradition = TRADITION_MAP[settings.traditionId] ?? TRADITION_MAP.rws;
  const previewCard = getTraditionDeck(settings.traditionId)[19] ?? getTraditionDeck(settings.traditionId)[0];

  const [activeTab, setActiveTab] = useState<'appearance' | 'library' | 'rules'>('appearance');
  const [editingSpread, setEditingSpread] = useState<SpreadTemplate | null>(null);
  const [spreadEditorOpen, setSpreadEditorOpen] = useState(false);

  const [editingDeck, setEditingDeck] = useState<CustomDeckSkin | null>(null);
  const [selectedOverrideCardId, setSelectedOverrideCardId] = useState<string>('major-00');
  const [overridePickerOpen, setOverridePickerOpen] = useState(false);
  const [showRandomnessNote, setShowRandomnessNote] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const backInputRef = useRef<HTMLInputElement | null>(null);
  const faceInputRef = useRef<HTMLInputElement | null>(null);
  const backupInputRef = useRef<HTMLInputElement | null>(null);

  const showNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice((curr) => (curr === msg ? null : curr)), 2400);
  };

  const update = <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    onChangeSettings({ ...settings, [key]: value });
  };

  const handleCreateDeck = async () => {
    const created: CustomDeckSkin = {
      id: `deck-${Date.now()}`,
      name: `${t.studio.newCustomDeck} ${customDecks.length + 1}`,
      createdAt: Date.now(),
      fallbackFilter: activeTradition.defaultDeckSkinId,
      cardImages: {},
    };
    await onSaveCustomDeck(created);
    setEditingDeck(created);
    await onChangeSettings({ ...settings, deckSkinId: created.id });
    showNotice(t.inspector.saved);
  };

  const handleUploadCustomBack = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingDeck) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file, 600);
      const next: CustomDeckSkin = { ...editingDeck, backImage: dataUrl };
      setEditingDeck(next);
      await onSaveCustomDeck(next);
      await onChangeSettings({ ...settings, deckSkinId: next.id, cardBackStyle: 'custom' });
      showNotice(t.inspector.saved);
    } catch {
      showNotice(t.studio.imageError);
    } finally {
      e.target.value = '';
    }
  };

  const handleUploadCardFace = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingDeck) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file, 640);
      const next: CustomDeckSkin = {
        ...editingDeck,
        cardImages: { ...editingDeck.cardImages, [selectedOverrideCardId]: dataUrl },
      };
      setEditingDeck(next);
      await onSaveCustomDeck(next);
      showNotice(t.inspector.saved);
    } catch {
      showNotice(t.studio.imageError);
    } finally {
      e.target.value = '';
    }
  };

  const handleExportBackup = async () => {
    const payload = await exportFullBackup();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `citrinitas-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotice(t.studio.exportBackup);
  };

  const handleImportBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as BackupPayload;
      const res = await importFullBackup(parsed);
      await onRefreshAll();
      showNotice(`${t.studio.importBackup} (${res.importedReadings})`);
    } catch (err) {
      showNotice(err instanceof Error ? err.message : t.studio.importError);
    } finally {
      e.target.value = '';
    }
  };

  const activeCustomDeck = customDecks.find((d) => d.id === settings.deckSkinId) ?? null;
  const overrideTargetCard =
    getTraditionCard(settings.traditionId, selectedOverrideCardId) ?? previewCard;

  return (
    <div className="h-full overflow-y-auto">
      <div
        className="mx-auto max-w-4xl space-y-6 px-4 py-5 sm:px-8 sm:py-7"
        style={{
          paddingTop: isMobile ? 'max(18px, env(safe-area-inset-top))' : undefined,
        }}
      >
        {/* Header + 6-Language Picker Modal Trigger */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-serif-editorial text-2xl font-medium">{t.studio.title}</h1>

          <div className="flex items-center gap-3">
            {notice && (
              <span className="text-[13px] font-medium" style={{ color: 'var(--accent)' }} role="status">
                {notice}
              </span>
            )}

            <button
              type="button"
              onClick={onOpenLanguageModal}
              aria-label={t.studio.language}
              className="btn-secondary h-[36px] min-h-[36px] gap-2 px-3 text-[13px]"
            >
              <Globe className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} style={{ color: 'var(--accent)' }} />
              <span>{langOpt.nativeName}</span>
            </button>
          </div>
        </header>

        {/* 3-Tab Studio Switcher (Appearance | Decks & Spreads | Rules & Data) */}
        <div
          role="tablist"
          aria-label={t.studio.title}
          className="grid grid-cols-3 gap-1 rounded-[8px] p-1"
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--line)',
          }}
        >
          {(
            [
              { id: 'appearance', label: t.studio.tabAppearance },
              { id: 'library', label: t.studio.tabLibrary },
              { id: 'rules', label: t.studio.tabRules },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className="min-h-[38px] whitespace-nowrap rounded-[6px] px-1.5 text-[12px] font-medium transition-colors sm:px-2 sm:text-[13px]"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                  color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                  border: active ? '1px solid var(--accent-line)' : '1px solid transparent',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: Appearance & Proportion Scale */}
        {activeTab === 'appearance' && (
          <div className="space-y-6">
            <section>
              <h2 className="font-serif-editorial text-[17px] font-medium" style={{ color: 'var(--ink)' }}>
                {t.studio.appSkins}
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {APP_SKINS.map((skin) => {
              const active = settings.skin === skin.id;
              return (
                <button
                  key={skin.id}
                  type="button"
                  onClick={() => update('skin', skin.id)}
                  className="editorial-tile flex flex-col overflow-hidden rounded-[6px] text-left"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: `1.5px solid ${active ? 'var(--accent)' : 'var(--line)'}`,
                    boxShadow: active ? 'var(--sec-shadow)' : 'none',
                  }}
                >
                  <div
                    className="relative flex h-24 w-full items-center justify-center p-3"
                    style={{ backgroundColor: skin.swatches[0] }}
                  >
                    {skin.isTactile && (
                      <div
                        className="pointer-events-none absolute inset-2"
                        style={{ border: `1px solid ${skin.swatches[2]}44` }}
                      />
                    )}
                    <div
                      className="flex h-14 w-9 items-center justify-center rounded-[2px]"
                      style={{
                        backgroundColor: skin.swatches[1],
                        border: `1px solid ${skin.swatches[2]}77`,
                        boxShadow: skin.isTactile ? '0 4px 10px rgba(0,0,0,0.4)' : 'none',
                      }}
                    >
                      <div
                        className="h-2.5 w-2.5 rotate-45"
                        style={{ backgroundColor: skin.swatches[2] }}
                      />
                    </div>
                    {active && (
                      <span
                        className="absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full"
                        style={{ backgroundColor: skin.swatches[2], color: skin.swatches[0] }}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </div>
                  <div className="px-3.5 py-2.5 text-center">
                    <div className="text-[14px] font-medium">{skin.name[lang]}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* UI Proportion Scale Selector (Small / Medium / Large) */}
          <div
            className="mt-3.5 rounded-[6px] p-3.5"
            style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--line)' }}
          >
            <div className="text-[14px] font-medium">{t.studio.uiScaleTitle}</div>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'compact', label: t.studio.uiScaleCompact, previewPx: '12px' },
                  { id: 'standard', label: t.studio.uiScaleStandard, previewPx: '14px' },
                  { id: 'large', label: t.studio.uiScaleLarge, previewPx: '16px' },
                ] as { id: UiScale; label: string; previewPx: string }[]
              ).map((opt) => {
                const active = (settings.uiScale ?? 'standard') === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => update('uiScale', opt.id)}
                    aria-pressed={active}
                    className="editorial-tile flex h-[44px] items-center justify-center gap-2 rounded-[5px] px-3 transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-recessed)',
                      color: active ? 'var(--accent)' : 'var(--ink)',
                      border: `1.5px solid ${active ? 'var(--accent)' : 'var(--line)'}`,
                    }}
                  >
                    <span
                      className="font-serif-editorial font-medium leading-none opacity-75"
                      style={{ fontSize: opt.previewPx }}
                    >
                      Aa
                    </span>
                    <span className="text-[13px] font-medium">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ambient Drifting Card-Gallery Backdrop Option right alongside Surface & Skin */}
          <div
            className="mt-3.5 flex items-center justify-between gap-4 rounded-[6px] px-4 py-3.5"
            style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--line)' }}
          >
            <div className="min-w-0">
              <div className="text-[14px] font-medium">{t.studio.ambientBackdrop}</div>
              <p className="mt-0.5 text-[12px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                {t.studio.ambientBackdropDesc}
              </p>
            </div>
            <TactileSwitch
              checked={settings.showAmbientBackdrop}
              onChange={(next) => update('showAmbientBackdrop', next)}
              ariaLabel={t.studio.ambientBackdrop}
            />
          </div>

          <div
            className="mt-3.5 divide-y rounded-[6px]"
            style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--line)' }}
          >
            <div
              className="flex min-h-[50px] items-center justify-between px-4 py-2.5"
              style={{ borderColor: 'var(--line)' }}
            >
              <span className="text-[14px]">{t.studio.showHomeUtilityPills}</span>
              <TactileSwitch
                checked={!(settings.hideHomeUtilityPills ?? false)}
                onChange={(next) => update('hideHomeUtilityPills', !next)}
                ariaLabel={t.studio.showHomeUtilityPills}
              />
            </div>

            <div
              className="flex min-h-[50px] items-center justify-between px-4 py-2.5"
              style={{ borderColor: 'var(--line)' }}
            >
              <span className="text-[14px]">{t.studio.showNavLanguageButton}</span>
              <TactileSwitch
                checked={!(settings.hideNavLanguageButton ?? isNativeApp())}
                onChange={(next) => update('hideNavLanguageButton', !next)}
                ariaLabel={t.studio.showNavLanguageButton}
              />
            </div>

            <div
              className="flex min-h-[50px] items-center justify-between px-4 py-2.5"
              style={{ borderColor: 'var(--line)' }}
            >
              <span className="text-[14px]">{t.studio.acoustics}</span>
              <TactileSwitch
                checked={settings.soundEnabled}
                onChange={(next) => update('soundEnabled', next)}
                ariaLabel={t.studio.acoustics}
              />
            </div>

            <div
              className="flex min-h-[50px] items-center justify-between px-4 py-2.5"
              style={{ borderColor: 'var(--line)' }}
            >
              <span className="text-[14px]">{t.studio.clothTexture}</span>
              <TactileSwitch
                checked={settings.showTableTexture}
                onChange={(next) => update('showTableTexture', next)}
                ariaLabel={t.studio.clothTexture}
              />
            </div>

            <div
              className="flex min-h-[50px] items-center justify-between px-4 py-2.5"
              style={{ borderColor: 'var(--line)' }}
            >
              <span className="text-[14px]">{t.studio.reducedMotion}</span>
              <TactileSwitch
                checked={settings.reducedMotion}
                onChange={(next) => update('reducedMotion', next)}
                ariaLabel={t.studio.reducedMotion}
              />
            </div>
          </div>
        </section>
      </div>
      )}

      {/* TAB 2: Active Tradition Banner + Editions, Custom Decks, Card Backs & Custom Spreads */}
      {activeTab === 'library' && (
        <div className="space-y-6">
          {/* Compact 1-row Active Tradition Banner linking directly to the Tin Cabinet */}
          <section
            className="flex items-center justify-between gap-3 rounded-[8px] px-3.5 py-3"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--line)',
            }}
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className="h-[52px] shrink-0 overflow-hidden rounded-[3px]"
                style={{
                  aspectRatio: String(getDeckAspectRatio(activeTradition.defaultDeckSkinId)),
                  backgroundColor: getDeckPaperGround(activeTradition.defaultDeckSkinId),
                  border: '1px solid var(--card-edge)',
                }}
              >
                <TarotPlateImage
                  src={activeTradition.tinArtwork}
                  alt={activeTradition.name[lang]}
                  paperGround={getDeckPaperGround(activeTradition.defaultDeckSkinId)}
                  retryLabel={t.table.retryImage}
                  imgClassName={`h-full w-full object-contain ${
                    activeTradition.id === 'rws' ? 'rws-img-centennial' : ''
                  }`}
                />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
                  {t.studio.traditionSection}
                </div>
                <div className="truncate font-serif-editorial text-[16px] font-medium">
                  {activeTradition.name[lang]}
                </div>
                <div className="font-mono-tabular text-[11px]" style={{ color: 'var(--muted)' }}>
                  {getLocalizedColophon(activeTradition.colophonCode, lang)}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenTinCabinet?.()}
              className="btn-secondary h-[38px] min-h-[38px] shrink-0 px-3.5 text-[13px]"
            >
              {t.studio.openTinCabinet}
            </button>
          </section>

          {/* Built-In Historical Editions & Custom Deck Plugins */}
          <section className="border-t pt-6" style={{ borderColor: 'var(--line)' }}>
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif-editorial text-[18px] font-medium" style={{ color: 'var(--ink)' }}>
              {t.studio.deckSkins}
            </h2>
            <button
              type="button"
              onClick={handleCreateDeck}
              className="btn-secondary min-h-[38px] px-3.5 text-[13px]"
            >
              <Plus className="h-3.5 w-3.5" />
              {t.studio.newCustomDeck}
            </button>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {activeTradition.editions.map((deck) => {
              const active = settings.deckSkinId === deck.id;
              return (
                <button
                  key={deck.id}
                  type="button"
                  onClick={() => {
                    setEditingDeck(null);
                    update('deckSkinId', deck.id);
                  }}
                  className="editorial-tile flex flex-col items-center rounded-[6px] p-3.5 text-center"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: `1.5px solid ${active ? 'var(--accent)' : 'var(--line)'}`,
                  }}
                >
                  <div className="w-[74px]">
                    <TarotCardView
                      card={previewCard}
                      isRevealed
                      deckSkinId={deck.id}
                      imageQuality="thumb"
                      backStyle={settings.cardBackStyle}
                    />
                  </div>
                  <div className="mt-3 text-[14px] font-medium">{deck.name[lang]}</div>
                  <div className="mt-0.5 text-[12px]" style={{ color: 'var(--muted)' }}>
                    {deck.summary[lang]}
                  </div>
                </button>
              );
            })}

            {customDecks.map((deck) => {
              const active = settings.deckSkinId === deck.id;
              const overrideCount = Object.keys(deck.cardImages).length;
              return (
                <div
                  key={deck.id}
                  className="flex flex-col items-center rounded-[6px] p-3.5 text-center"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: `1.5px solid ${active ? 'var(--accent)' : 'var(--line)'}`,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => update('deckSkinId', deck.id)}
                    className="flex w-full flex-col items-center"
                  >
                    <div className="w-[74px]">
                      <TarotCardView
                        card={previewCard}
                        isRevealed
                        deckSkinId={deck.id}
                        customDeck={deck}
                        imageQuality="thumb"
                        backStyle={deck.backImage ? 'custom' : settings.cardBackStyle}
                      />
                    </div>
                    <div className="mt-3 truncate text-[14px] font-medium">{deck.name}</div>
                    <div className="mt-0.5 text-[12px]" style={{ color: 'var(--muted)' }}>
                      {t.studio.customDeckCountPrefix} {overrideCount} {t.studio.customDeckCountSuffix}
                    </div>
                  </button>
                  <div className="mt-2.5 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setEditingDeck(deck)}
                      className="btn-secondary min-h-[34px] px-3 text-[12px]"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      {t.studio.configure}
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (editingDeck?.id === deck.id) setEditingDeck(null);
                        await onDeleteCustomDeck(deck.id);
                        if (settings.deckSkinId === deck.id) {
                          update('deckSkinId', activeTradition.defaultDeckSkinId);
                        }
                      }}
                      aria-label={t.inspector.removeCard}
                      className="btn-icon h-9 w-9"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Inline Custom Deck Skin Configurator — ZERO <select> dropdowns! */}
          {editingDeck && (
            <div
              className="mt-4 space-y-5 rounded-[6px] p-5"
              style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--accent-line)' }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-medium">{t.studio.editCustomDeck}</span>
                <button
                  type="button"
                  onClick={() => setEditingDeck(null)}
                  className="btn-ghost min-h-[34px] px-3 text-[13px]"
                >
                  {t.studio.done}
                </button>
              </div>

              <div>
                <label className="block text-[12px]" style={{ color: 'var(--muted)' }}>
                  {t.studio.deckName}
                </label>
                <input
                  type="text"
                  value={editingDeck.name}
                  onChange={async (e) => {
                    const next = { ...editingDeck, name: e.target.value };
                    setEditingDeck(next);
                    await onSaveCustomDeck(next);
                  }}
                  className="mt-1.5 h-10 w-full rounded-[4px] px-3 text-[14px]"
                  style={{
                    backgroundColor: 'var(--surface-recessed)',
                    color: 'var(--ink)',
                    border: '1px solid var(--line-strong)',
                  }}
                />
              </div>

              <div>
                <div className="mb-2 text-[12px]" style={{ color: 'var(--muted)' }}>
                  {t.studio.fallbackBase}
                </div>
                <div className="flex flex-wrap gap-2">
                  {ALL_BUILTIN_EDITIONS.map((b) => {
                    const active = editingDeck.fallbackFilter === b.id;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={async () => {
                          const next = { ...editingDeck, fallbackFilter: b.id };
                          setEditingDeck(next);
                          await onSaveCustomDeck(next);
                        }}
                        className="touch-chip"
                        style={{
                          backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-recessed)',
                          color: active ? 'var(--accent)' : 'var(--muted)',
                          border: `1px solid ${active ? 'var(--accent-line)' : 'var(--line)'}`,
                        }}
                      >
                        {b.name[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div
                  className="flex items-center justify-between gap-3 rounded-[4px] p-3.5"
                  style={{ backgroundColor: 'var(--surface-recessed)', border: '1px solid var(--line)' }}
                >
                  <div className="text-[13px]">
                    <div className="font-medium">{t.studio.customBack}</div>
                    <div className="text-[12px]" style={{ color: 'var(--muted)' }}>
                      {editingDeck.backImage ? t.studio.uploadedHint : t.studio.notUploaded}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => backInputRef.current?.click()}
                    className="btn-secondary min-h-[38px] px-3 text-[13px]"
                  >
                    <ImagePlus className="h-4 w-4" />
                    {t.studio.upload}
                  </button>
                  <input
                    ref={backInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleUploadCustomBack}
                    className="hidden"
                  />
                </div>

                <div
                  className="flex items-center justify-between gap-2 rounded-[4px] p-3.5"
                  style={{ backgroundColor: 'var(--surface-recessed)', border: '1px solid var(--line)' }}
                >
                  <button
                    type="button"
                    onClick={() => setOverridePickerOpen(true)}
                    className="min-w-0 flex-1 text-left text-[13px]"
                  >
                    <div className="text-[12px]" style={{ color: 'var(--muted)' }}>
                      {t.studio.replaceFace}
                    </div>
                    <div className="truncate font-medium" style={{ color: 'var(--accent)' }}>
                      {getLocalizedCardName(overrideTargetCard, settings.traditionId, lang)} ▾
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => faceInputRef.current?.click()}
                    className="btn-secondary min-h-[38px] shrink-0 px-3 text-[13px]"
                  >
                    <ImagePlus className="h-4 w-4" />
                    {t.studio.upload}
                  </button>
                  <input
                    ref={faceInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleUploadCardFace}
                    className="hidden"
                  />
                </div>
              </div>
            </div>
          )}
        </section>

        {/* 4. Symmetrical Card Backs */}
        <section className="border-t pt-8" style={{ borderColor: 'var(--line)' }}>
          <h2 className="font-serif-editorial text-[18px] font-medium" style={{ color: 'var(--ink)' }}>
            {t.studio.cardBacks}
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CARD_BACK_OPTIONS.map((opt) => {
              const active = settings.cardBackStyle === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => update('cardBackStyle', opt.id)}
                  className="editorial-tile flex flex-col items-center rounded-[6px] p-3.5 text-center"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: `1.5px solid ${active ? 'var(--accent)' : 'var(--line)'}`,
                  }}
                >
                  <div className="w-[66px]">
                    <TarotCardView
                      isRevealed={false}
                      deckSkinId={settings.deckSkinId}
                      backStyle={opt.id}
                    />
                  </div>
                  <div className="mt-2.5 text-[13px] font-medium">{opt.name[lang]}</div>
                </button>
              );
            })}
            {activeCustomDeck?.backImage && (
              <button
                type="button"
                onClick={() => update('cardBackStyle', 'custom')}
                className="editorial-tile flex flex-col items-center rounded-[6px] p-3.5 text-center"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: `1.5px solid ${
                    settings.cardBackStyle === 'custom' ? 'var(--accent)' : 'var(--line)'
                  }`,
                }}
              >
                <div className="w-[66px]">
                  <TarotCardView
                    isRevealed={false}
                    deckSkinId={settings.deckSkinId}
                    customDeck={activeCustomDeck}
                    backStyle="custom"
                  />
                </div>
                <div className="mt-2.5 text-[13px] font-medium">{t.studio.customBackLabel}</div>
                <div className="text-[12px]" style={{ color: 'var(--muted)' }}>
                  {activeCustomDeck.name}
                </div>
              </button>
            )}
          </div>
        </section>

        {/* 5. Custom Spreads */}
        <section className="border-t pt-6" style={{ borderColor: 'var(--line)' }}>
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif-editorial text-[18px] font-medium" style={{ color: 'var(--ink)' }}>
              {t.studio.customSpreads}
            </h2>
            <button
              type="button"
              onClick={() => {
                setEditingSpread(null);
                setSpreadEditorOpen(true);
              }}
              className="btn-secondary min-h-[38px] px-3.5 text-[13px]"
            >
              <Plus className="h-3.5 w-3.5" />
              {t.studio.newSpread}
            </button>
          </div>

          {customSpreads.length === 0 ? (
            <p className="mt-3 text-[14px]" style={{ color: 'var(--muted)' }}>
              {t.studio.noCustomSpreads}
            </p>
          ) : (
            <ul
              className="mt-3 divide-y rounded-[6px]"
              style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--line)' }}
            >
              {customSpreads.map((s) => (
                <li
                  key={s.id}
                  className="flex items-center justify-between gap-3 px-4 py-3.5"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <div>
                    <div className="text-[14px] font-medium">
                      {s.nameZh}{' '}
                      <span className="font-mono-tabular text-[12px]" style={{ color: 'var(--muted)' }}>
                        · {s.slots.length} {t.studio.cardsUnit}
                      </span>
                    </div>
                    <div className="text-[12px]" style={{ color: 'var(--muted)' }}>
                      {s.description}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSpread(s);
                        setSpreadEditorOpen(true);
                      }}
                      className="btn-secondary min-h-[36px] px-3 text-[13px]"
                    >
                      {t.studio.edit}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteCustomSpread(s.id)}
                      aria-label={t.inspector.removeCard}
                      className="btn-icon h-9 w-9"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
        </div>
      )}

        {/* TAB 3: Reading Rules, Reversals & Local Backup */}
        {activeTab === 'rules' && (
          <section className="space-y-4">
            <h2 className="font-serif-editorial text-[17px] font-medium" style={{ color: 'var(--ink)' }}>
              {t.studio.rulesAndData}
            </h2>

            <div
              className="divide-y rounded-[6px]"
              style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--line)' }}
            >
              <div
                className="flex min-h-[52px] items-center justify-between px-4 py-3"
                style={{ borderColor: 'var(--line)' }}
              >
                <span className="text-[14px]">{t.studio.allowReversals}</span>
                <TactileSwitch
                  checked={settings.allowReversals}
                  onChange={(next) => update('allowReversals', next)}
                  ariaLabel={t.studio.allowReversals}
                />
              </div>

              <div style={{ borderColor: 'var(--line)' }}>
                <button
                  type="button"
                  onClick={() => setShowRandomnessNote((v) => !v)}
                  className="flex min-h-[46px] w-full items-center justify-between px-4 py-2.5 text-left text-[13px]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  <span>{t.studio.randomnessTitle}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${showRandomnessNote ? 'rotate-180' : ''}`}
                    style={{ color: 'var(--muted)' }}
                  />
                </button>
                {showRandomnessNote && (
                  <p
                    className="px-4 pb-3.5 text-[12.5px] leading-relaxed"
                    style={{ color: 'var(--muted)' }}
                  >
                    {t.studio.naturalPhysicsNote}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {onReplayOnboarding && (
                <button
                  type="button"
                  onClick={onReplayOnboarding}
                  className="btn-secondary text-[13px]"
                >
                  <Compass className="h-4 w-4" />
                  {ONBOARDING_COPY[lang].replayButton}
                </button>
              )}
              <button type="button" onClick={handleExportBackup} className="btn-secondary text-[13px]">
                <Download className="h-4 w-4" />
                {t.studio.exportBackup}
              </button>
              <button
                type="button"
                onClick={() => backupInputRef.current?.click()}
                className="btn-secondary text-[13px]"
              >
                <Upload className="h-4 w-4" />
                {t.studio.importBackup}
              </button>
              <input
                ref={backupInputRef}
                type="file"
                accept="application/json"
                onChange={handleImportBackup}
                className="hidden"
              />
            </div>

            {!isStandalonePwa && isMobile && (
              <p className="pt-2 text-[13px]" style={{ color: 'var(--muted)' }}>
                {t.studio.pwaHint}
              </p>
            )}

            <p className="pt-3 text-[12px] leading-relaxed" style={{ color: 'var(--muted)' }}>
              {t.studio.colophon}
            </p>
          </section>
        )}
      </div>

      {spreadEditorOpen && (
        <Suspense fallback={null}>
          <SpreadEditorModal
            open={spreadEditorOpen}
            language={lang}
            initialSpread={editingSpread}
            onSave={async (spread) => {
              await onSaveCustomSpread(spread);
              showNotice(t.table.toastCreatedSpread);
            }}
            onClose={() => setSpreadEditorOpen(false)}
          />
        </Suspense>
      )}

      {overridePickerOpen && (
        <Suspense fallback={null}>
          <PhysicalCardPickerModal
            open={overridePickerOpen}
            isMobile={isMobile}
            language={lang}
            traditionId={settings.traditionId}
            slotLabel={t.studio.chooseCard}
            usedCardIds={new Set()}
            allowReversals={false}
            deckSkinId={editingDeck?.id ?? settings.deckSkinId}
            customDeck={editingDeck}
            onSelect={(card) => {
              setSelectedOverrideCardId(card.id);
              setOverridePickerOpen(false);
            }}
            onClose={() => setOverridePickerOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
