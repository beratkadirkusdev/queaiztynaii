import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ARCHETYPES, type ArchetypeConfig, type ArchetypeId } from '../config/archetypes';
import { TRANSLATIONS, type Language, type TranslationDictionary } from '../i18n/translations';

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslationDictionary;
  activeArchetype: ArchetypeId;
  setActiveArchetype: (id: ArchetypeId) => void;
  archetypeConfig: ArchetypeConfig;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  isOverlayOpen: boolean;
  setIsOverlayOpen: (open: boolean) => void;
  toggleOverlay: () => void;
  prefersReducedMotion: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

const LANG_STORAGE_KEY = 'quee_quezityn_lang';

function readInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'tr') return saved;
  } catch {
    // Fallback to Turkish default
  }
  return 'tr';
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(readInitialLanguage);
  const [activeArchetype, setActiveArchetype] = useState<ArchetypeId>('mio');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const framerReduced = useReducedMotion();
  const prefersReducedMotion = Boolean(framerReduced);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'tr' ? 'en' : 'tr');
  }, [language, setLanguage]);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  const toggleOverlay = useCallback(() => {
    setIsOverlayOpen((prev) => !prev);
  }, []);

  const archetypeConfig = ARCHETYPES[activeArchetype];

  // Sync HTML lang attribute and localized browser tab title
  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === 'tr'
        ? 'Quee — by Quezityn | Yeni Nesil Masaüstü Odak Asistanı'
        : 'Quee — by Quezityn | Next-Gen Desktop Focus Companion';
  }, [language]);

  // Sync root CSS custom properties for Chromatic Arc & Ambient Morph
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--quee-arc', archetypeConfig.arcColor);
    root.style.setProperty('--quee-arc-ink', archetypeConfig.arcInk);
    root.style.setProperty('--quee-pill-bg', archetypeConfig.pillBg);
    root.style.setProperty('--quee-pill-ink', archetypeConfig.pillInk);
    root.style.setProperty('--quee-accent', archetypeConfig.accentHex);
    root.style.setProperty('--quee-shadow-tint', archetypeConfig.shadowTint);
  }, [archetypeConfig]);

  // Global Alt + Q focus shortcut + Escape drawer handler
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey && (event.code === 'KeyQ' || event.key.toLowerCase() === 'q')) {
        event.preventDefault();
        setIsOverlayOpen((prev) => !prev);
      } else if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t: TRANSLATIONS[language],
      activeArchetype,
      setActiveArchetype,
      archetypeConfig,
      isMenuOpen,
      setIsMenuOpen,
      toggleMenu,
      isOverlayOpen,
      setIsOverlayOpen,
      toggleOverlay,
      prefersReducedMotion,
    }),
    [
      language,
      setLanguage,
      toggleLanguage,
      activeArchetype,
      archetypeConfig,
      isMenuOpen,
      toggleMenu,
      isOverlayOpen,
      toggleOverlay,
      prefersReducedMotion,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
