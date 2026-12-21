import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Globe, Smartphone } from 'lucide-react';
import {
  IconAtelier,
  IconCompendium,
  IconJournal,
  IconTable,
} from './components/AtelierIcons';
import { BottomSheet } from './components/BottomSheet';
import { LanguagePickerModal } from './components/LanguagePickerModal';
import { OnboardingGuideModal } from './components/OnboardingGuideModal';
import { ReadingWorkbench } from './components/ReadingWorkbench';

const CompendiumAtlas = lazy(() =>
  import('./components/CompendiumAtlas').then((m) => ({ default: m.CompendiumAtlas }))
);
const JournalArchive = lazy(() =>
  import('./components/JournalArchive').then((m) => ({ default: m.JournalArchive }))
);
const StudioView = lazy(() =>
  import('./components/StudioView').then((m) => ({ default: m.StudioView }))
);
import { APP_SKIN_MAP } from './data/skins';
import { TRADITION_MAP } from './data/tarotSystems';
import { loadLocaleLiterature } from './data/traditionLiterature';
import {
  DEFAULT_SETTINGS,
  deleteCustomDeck,
  deleteCustomSpread,
  deleteReading,
  listCustomDecks,
  listCustomSpreads,
  listReadings,
  loadSettings,
  saveCustomDeck,
  saveCustomSpread,
  saveSettings,
  upsertReading,
} from './db/storage';
import { useViewport } from './hooks/useViewport';
import { isNativeApp } from './utils/platform';
import {
  getAppName,
  getAppTitle,
  LANGUAGE_OPTION_MAP,
  UI_TEXT,
} from './i18n/translations';
import type {
  AppLanguage,
  AppSettings,
  AppView,
  BuiltinDeckSkinId,
  CustomDeckSkin,
  ReadingRecord,
  SpreadTemplate,
  TarotTraditionId,
} from './types/tarot';

const EASE_ENTER: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

type WebkitFullscreenDoc = Document & {
  webkitFullscreenEnabled?: boolean;
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

type WebkitFullscreenEl = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};

const NAV_ARIA_BY_LANG: Record<AppLanguage, { primary: string; workspace: string; bottom: string }> = {
  zh: { primary: '主导航', workspace: '工作区', bottom: '底部导航' },
  en: { primary: 'Primary Navigation', workspace: 'Workspace', bottom: 'Bottom Navigation' },
  ja: { primary: 'メインナビゲーション', workspace: 'ワークスペース', bottom: 'ボトムナビゲーション' },
  fr: { primary: 'Navigation principale', workspace: 'Espace de travail', bottom: 'Navigation inférieure' },
  es: { primary: 'Navegación principal', workspace: 'Espacio de trabajo', bottom: 'Navegación inferior' },
  de: { primary: 'Hauptnavigation', workspace: 'Arbeitsbereich', bottom: 'Untere Navigation' },
};

export default function App() {
  const viewport = useViewport();
  const { isMobile, isStandalonePwa } = viewport;
  const [view, setView] = useState<AppView>('table');
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [readings, setReadings] = useState<ReadingRecord[]>([]);
  const [customSpreads, setCustomSpreads] = useState<SpreadTemplate[]>([]);
  const [customDecks, setCustomDecks] = useState<CustomDeckSkin[]>([]);
  const [editingRecord, setEditingRecord] = useState<ReadingRecord | null>(null);
  const [languageModalOpen, setLanguageModalOpen] = useState(false);
  const [firstRunLanguageRequired, setFirstRunLanguageRequired] = useState(false);
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const firstRunCheckedRef = useRef(false);
  const [mobileImmersiveReading, setMobileImmersiveReading] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [installGuideOpen, setInstallGuideOpen] = useState(false);
  const [openTinSignal, setOpenTinSignal] = useState(0);
  const deferredInstallRef = useRef<BeforeInstallPromptEvent | null>(null);

  const canFullscreen =
    typeof document !== 'undefined' &&
    Boolean(
      document.fullscreenEnabled ||
        (document as WebkitFullscreenDoc).webkitFullscreenEnabled
    ) &&
    !isStandalonePwa;

  const t = UI_TEXT[settings.language];
  const activeLangOpt = LANGUAGE_OPTION_MAP[settings.language] ?? LANGUAGE_OPTION_MAP.zh;

  const navItems: { id: AppView; label: string; icon: typeof IconTable }[] = [
    { id: 'table', label: t.nav.table, icon: IconTable },
    { id: 'journal', label: t.nav.journal, icon: IconJournal },
    { id: 'compendium', label: t.nav.compendium, icon: IconCompendium },
    { id: 'studio', label: t.nav.studio, icon: IconAtelier },
  ];

  const refreshData = useCallback(async () => {
    const [s, r, sp, dk] = await Promise.all([
      loadSettings(),
      listReadings(),
      listCustomSpreads(),
      listCustomDecks(),
    ]);
    setSettings(s);
    setReadings(r);
    setCustomSpreads(sp);
    setCustomDecks(dk);

    if (!firstRunCheckedRef.current) {
      firstRunCheckedRef.current = true;
      if (isNativeApp() && !s.hasChosenLanguage) {
        setFirstRunLanguageRequired(true);
        setLanguageModalOpen(true);
      } else if (!s.hasCompletedOnboarding) {
        setOnboardingOpen(true);
      }
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  useEffect(() => {
    const meta = APP_SKIN_MAP[settings.skin] ?? APP_SKIN_MAP.baize;
    const langMeta = LANGUAGE_OPTION_MAP[settings.language] ?? LANGUAGE_OPTION_MAP.zh;
    document.documentElement.setAttribute('data-skin', settings.skin);
    document.documentElement.setAttribute('lang', langMeta.htmlLang);
    document.documentElement.setAttribute('data-ui-scale', settings.uiScale ?? 'standard');
    document.documentElement.setAttribute(
      'data-reduced-motion',
      settings.reducedMotion ? 'true' : 'false'
    );
    const appName = getAppName(settings.language);
    document.title = getAppTitle(settings.language);
    const metaAppleTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (metaAppleTitle) metaAppleTitle.setAttribute('content', appName);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', meta.themeColor);
  }, [settings.skin, settings.language, settings.reducedMotion, settings.uiScale]);

  // Dynamically load heavy CJK editorial fonts ONLY for active language without blocking first paint
  // and warm the localized primary-literature chunk so Card Inspector & AI export have zero English flash.
  useEffect(() => {
    const lang = settings.language;
    if (lang !== 'zh' && lang !== 'en') {
      void loadLocaleLiterature(lang);
    }
    if (lang !== 'zh' && lang !== 'ja') return;
    const id = `arcana-cjk-font-${lang}`;
    if (document.getElementById(id)) return;
    const href =
      lang === 'zh'
        ? 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500&family=Noto+Serif+SC:wght@400;500;600&display=swap'
        : 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500&family=Shippori+Mincho:wght@400;500;600&display=swap';
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  }, [settings.language]);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      deferredInstallRef.current = e as BeforeInstallPromptEvent;
    };
    const onFullscreenChange = () => {
      const doc = document as WebkitFullscreenDoc;
      setIsFullscreen(Boolean(doc.fullscreenElement || doc.webkitFullscreenElement));
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onFullscreenChange);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', onFullscreenChange);
    };
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      const doc = document as WebkitFullscreenDoc;
      const root = document.documentElement as WebkitFullscreenEl;
      if (doc.fullscreenElement || doc.webkitFullscreenElement) {
        if (doc.exitFullscreen) await doc.exitFullscreen();
        else if (doc.webkitExitFullscreen) await doc.webkitExitFullscreen();
      } else if (root.requestFullscreen) {
        await root.requestFullscreen();
      } else if (root.webkitRequestFullscreen) {
        await root.webkitRequestFullscreen();
      }
    } catch {
      // gracefully ignore blocked fullscreen attempts
    }
  }, []);

  const handleInstallPwa = useCallback(async () => {
    const deferred = deferredInstallRef.current;
    if (deferred) {
      try {
        await deferred.prompt();
        await deferred.userChoice;
      } catch {
        setInstallGuideOpen(true);
      } finally {
        deferredInstallRef.current = null;
      }
      return;
    }
    setInstallGuideOpen(true);
  }, []);

  const activeCustomDeck = useMemo(
    () => customDecks.find((d) => d.id === settings.deckSkinId) ?? null,
    [customDecks, settings.deckSkinId]
  );

  const handleSettingsChange = async (next: AppSettings) => {
    setSettings(next);
    await saveSettings(next);
  };

  const handleChangeTradition = async (
    traditionId: TarotTraditionId,
    deckSkinId: BuiltinDeckSkinId
  ) => {
    const next: AppSettings = { ...settings, traditionId, deckSkinId };
    setSettings(next);
    await saveSettings(next);
  };

  const handleSaveReading = async (record: ReadingRecord) => {
    await upsertReading(record);
    setReadings(await listReadings());
  };

  const handleDeleteReading = async (id: string) => {
    await deleteReading(id);
    setReadings(await listReadings());
  };

  const handleSaveCustomSpread = async (spread: SpreadTemplate) => {
    await saveCustomSpread(spread);
    setCustomSpreads(await listCustomSpreads());
  };

  const handleDeleteCustomSpread = async (id: string) => {
    await deleteCustomSpread(id);
    setCustomSpreads(await listCustomSpreads());
  };

  const handleSaveCustomDeck = async (deck: CustomDeckSkin) => {
    await saveCustomDeck(deck);
    setCustomDecks(await listCustomDecks());
  };

  const handleDeleteCustomDeck = async (id: string) => {
    await deleteCustomDeck(id);
    setCustomDecks(await listCustomDecks());
  };

  return (
    <div className="flex h-dvh w-screen flex-col overflow-hidden">
      {/* Desktop Form Factor: Single Unified Museum-Gallery Top Studio Bar */}
      {!isMobile && (
        <header
          aria-label={NAV_ARIA_BY_LANG[settings.language].primary}
          className="relative z-40 flex h-[54px] shrink-0 items-center justify-between px-6"
          style={{
            backgroundColor: 'var(--bg)',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <div className="flex items-center gap-8">
            <button
              type="button"
              onClick={() => setView('table')}
              className="flex items-center gap-2.5 transition-opacity hover:opacity-85"
            >
              <img
                src="./icon-192.png"
                alt=""
                aria-hidden="true"
                className="h-[22px] w-[22px] rounded-[5px] object-cover"
                style={{ boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.14)' }}
              />
              <span className="font-brand-wordmark whitespace-nowrap text-[16px]">
                {getAppName(settings.language)}
              </span>
            </button>

            <nav className="flex items-center gap-1" aria-label={NAV_ARIA_BY_LANG[settings.language].workspace}>
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = view === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setView(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className="relative flex h-[54px] items-center gap-2 px-3.5 text-[14px] font-medium transition-colors"
                    style={{ color: active ? 'var(--ink)' : 'var(--muted)' }}
                  >
                    <Icon size={16} active={active} />
                    <span>{item.label}</span>
                    {item.id === 'journal' && readings.length > 0 && (
                      <span
                        className="font-mono-tabular text-[11px]"
                        style={{ color: active ? 'var(--accent)' : 'var(--muted)' }}
                      >
                        {readings.length}
                      </span>
                    )}
                    {active && (
                      <motion.span
                        layoutId="desktop-top-nav-rule"
                        transition={{ duration: 0.2, ease: EASE_ENTER }}
                        className="absolute inset-x-3 bottom-0 h-[2px]"
                        style={{ backgroundColor: 'var(--accent)' }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Language Switcher — Always shown by default on Web; controllable in Settings */}
          {!(settings.hideNavLanguageButton ?? false) && (
            <button
              type="button"
              onClick={() => setLanguageModalOpen(true)}
              aria-label={t.languageModal.title}
              className="btn-secondary h-[34px] min-h-[34px] gap-2 px-3 text-[13px]"
              style={
                languageModalOpen
                  ? { borderColor: 'var(--accent-line)', color: 'var(--accent)' }
                  : undefined
              }
            >
              <Globe className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} style={{ color: 'var(--accent)' }} />
              <span>{activeLangOpt.nativeName}</span>
            </button>
          )}
        </header>
      )}

      {/* Main Viewport Canvas (ReadingWorkbench stays mounted so active reading never resets) */}
      <main className="relative min-h-0 min-w-0 flex-1 overflow-hidden">
        <div className={view === 'table' ? 'h-full w-full' : 'hidden'}>
          <ReadingWorkbench
            viewport={viewport}
            settings={settings}
            customSpreads={customSpreads}
            activeCustomDeck={activeCustomDeck}
            editingRecord={editingRecord}
            isVisible={view === 'table'}
            isStandalonePwa={isStandalonePwa}
            isFullscreen={isFullscreen}
            canFullscreen={canFullscreen}
            openTinSignal={openTinSignal}
            onToggleFullscreen={handleToggleFullscreen}
            onInstallPwa={handleInstallPwa}
            onHideHomeUtilityPills={() =>
              handleSettingsChange({ ...settings, hideHomeUtilityPills: true })
            }
            onReadingFocusChange={setMobileImmersiveReading}
            onChangeTradition={handleChangeTradition}
            onSaveReading={handleSaveReading}
            onSaveCustomSpread={handleSaveCustomSpread}
            onClearEditingRecord={() => setEditingRecord(null)}
          />
        </div>

        <Suspense fallback={null}>
          {view === 'journal' && (
            <JournalArchive
              isMobile={isMobile}
              readings={readings}
              customSpreads={customSpreads}
              settings={settings}
              activeCustomDeck={activeCustomDeck}
              onUpdateReading={handleSaveReading}
              onDeleteReading={handleDeleteReading}
              onOpenOnTable={(rec) => {
                if (rec.traditionId && rec.traditionId !== settings.traditionId) {
                  const fallbackSkin = TRADITION_MAP[rec.traditionId].defaultDeckSkinId;
                  handleSettingsChange({
                    ...settings,
                    traditionId: rec.traditionId,
                    deckSkinId: rec.deckSkinId ?? fallbackSkin,
                  });
                }
                setEditingRecord(rec);
                setView('table');
              }}
            />
          )}

          {view === 'compendium' && (
            <CompendiumAtlas
              isMobile={isMobile}
              settings={settings}
              activeCustomDeck={activeCustomDeck}
            />
          )}

          {view === 'studio' && (
            <StudioView
              isMobile={isMobile}
              isStandalonePwa={isStandalonePwa}
              settings={settings}
              customDecks={customDecks}
              customSpreads={customSpreads}
              onChangeSettings={handleSettingsChange}
              onChangeTradition={handleChangeTradition}
              onOpenLanguageModal={() => setLanguageModalOpen(true)}
              onOpenTinCabinet={() => {
                setView('table');
                setOpenTinSignal((n) => n + 1);
              }}
              onReplayOnboarding={() => {
                setView('table');
                setOnboardingOpen(true);
              }}
              onSaveCustomDeck={handleSaveCustomDeck}
              onDeleteCustomDeck={handleDeleteCustomDeck}
              onSaveCustomSpread={handleSaveCustomSpread}
              onDeleteCustomSpread={handleDeleteCustomSpread}
              onRefreshAll={refreshData}
            />
          )}
        </Suspense>
      </main>

      {/* Mobile Portrait Native Bottom Tab Bar — Auto-Retracts During Active Readings For Maximum Reading Cloth */}
      <AnimatePresence initial={false}>
        {isMobile && !(view === 'table' && mobileImmersiveReading) && (
          <motion.nav
            key="mobile-bottom-nav"
            aria-label={NAV_ARIA_BY_LANG[settings.language].bottom}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_ENTER }}
            className="flex shrink-0 items-center overflow-hidden"
            style={{
              backgroundColor: 'var(--chrome-bg)',
              borderTop: '1px solid var(--line)',
              paddingBottom: 'env(safe-area-inset-bottom)',
            }}
          >
            <div className="grid min-w-0 flex-1 grid-cols-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = view === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setView(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className="relative flex h-[50px] flex-col items-center justify-center gap-0.5 transition-colors"
                    style={{ color: active ? 'var(--accent)' : 'var(--muted)' }}
                  >
                    {active && (
                      <motion.span
                        layoutId="mobile-tab-bar-rule"
                        transition={{ duration: 0.2, ease: EASE_ENTER }}
                        className="absolute top-0 h-[2px] w-8"
                        style={{ backgroundColor: 'var(--accent)' }}
                      />
                    )}
                    <Icon size={17} active={active} />
                    <span className="max-w-[72px] truncate text-[10.5px] font-medium leading-none">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* On Web browsers, keep the globe language switcher obvious in the bottom bar; on native Android APK, hide by default (still editable in Settings). */}
            {!(settings.hideNavLanguageButton ?? isNativeApp()) && (
              <div
                className="flex h-[50px] shrink-0 items-center pl-2 pr-2.5"
                style={{ borderLeft: '1px solid var(--line)' }}
              >
                <button
                  type="button"
                  onClick={() => setLanguageModalOpen(true)}
                  aria-label={t.languageModal.title}
                  title={`${t.languageModal.title} (${activeLangOpt.nativeName})`}
                  className="flex h-[36px] w-[38px] flex-col items-center justify-center gap-0.5 rounded-[5px] transition-colors active:scale-[0.96]"
                  style={{
                    color: languageModalOpen ? 'var(--accent)' : 'var(--ink-secondary)',
                    border: `1px solid ${languageModalOpen ? 'var(--accent-line)' : 'var(--line-strong)'}`,
                    backgroundColor: languageModalOpen ? 'var(--accent-soft)' : 'var(--surface-recessed)',
                    boxShadow: 'inset 0 1px 0 var(--top-light)',
                  }}
                >
                  <Globe className="h-[13px] w-[13px]" strokeWidth={1.65} style={{ color: 'var(--accent)' }} />
                  <span className="font-mono-tabular text-[9.5px] font-medium leading-none">
                    {activeLangOpt.shortCode}
                  </span>
                </button>
              </div>
            )}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Mobile PWA / Standalone App Installation Instructions Sheet */}
      <BottomSheet
        open={installGuideOpen}
        title={t.table.installTitle}
        closeLabel={t.languageModal.close}
        onClose={() => setInstallGuideOpen(false)}
      >
        <div className="space-y-3.5 px-4 pb-6 pt-4">
          <div
            className="flex items-start gap-3 rounded-[6px] p-3.5"
            style={{ backgroundColor: 'var(--surface-recessed)', border: '1px solid var(--line)' }}
          >
            <Smartphone className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--ink)' }}>
              {t.table.installAndroidStep}
            </p>
          </div>
          <div
            className="flex items-start gap-3 rounded-[6px] p-3.5"
            style={{ backgroundColor: 'var(--surface-recessed)', border: '1px solid var(--line)' }}
          >
            <Smartphone className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--muted)' }} />
            <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {t.table.installIosStep}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setInstallGuideOpen(false)}
            className="btn-primary h-[42px] w-full text-[14px]"
          >
            {t.table.done}
          </button>
        </div>
      </BottomSheet>

      {/* International 6-Language Selection Modal / Mobile BottomSheet */}
      <LanguagePickerModal
        open={languageModalOpen}
        isMobile={isMobile}
        language={settings.language}
        required={firstRunLanguageRequired}
        hideNavLanguageButton={settings.hideNavLanguageButton ?? isNativeApp()}
        onHideNavLanguageButton={() =>
          handleSettingsChange({ ...settings, hideNavLanguageButton: true })
        }
        onSelect={async (nextLang) => {
          const wasFirstRun = firstRunLanguageRequired;
          const nextSettings: AppSettings = {
            ...settings,
            language: nextLang,
            hasChosenLanguage: true,
            ...(wasFirstRun && isNativeApp() && settings.hideNavLanguageButton === undefined
              ? { hideNavLanguageButton: true }
              : {}),
          };
          // Ensure native APK hides nav globe button by default after first-run language choice
          if (wasFirstRun && isNativeApp()) {
            nextSettings.hideNavLanguageButton = true;
          }
          setFirstRunLanguageRequired(false);
          await handleSettingsChange(nextSettings);
          if (wasFirstRun && !nextSettings.hasCompletedOnboarding) {
            setOnboardingOpen(true);
          }
        }}
        onClose={() => {
          if (firstRunLanguageRequired) return;
          setLanguageModalOpen(false);
        }}
      />

      {/* First-Run Onboarding Guide (Replayable Anytime from Settings -> Rules & Data) */}
      <OnboardingGuideModal
        open={onboardingOpen}
        language={settings.language}
        onComplete={() => {
          setOnboardingOpen(false);
          if (!settings.hasCompletedOnboarding) {
            handleSettingsChange({ ...settings, hasCompletedOnboarding: true });
          }
        }}
      />
    </div>
  );
}
