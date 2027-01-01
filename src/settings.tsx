import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocales } from 'expo-localization';
import { createContext, type ReactNode, useContext, useEffect, useState } from 'react';
import { Appearance } from 'react-native';

import type { Localized } from './recipes';
import { type Language, languages, strings } from './strings';

const SETTINGS_KEY = 'settings';

/** What the user has chosen. A missing value follows the system. */
type Choices = { language?: Language; scheme?: 'light' | 'dark' };

const isLanguage = (value: unknown): value is Language => languages.includes(value as Language);

async function loadChoices(): Promise<Choices> {
  try {
    const saved = JSON.parse((await AsyncStorage.getItem(SETTINGS_KEY)) ?? '{}') ?? {};
    return {
      language: isLanguage(saved.language) ? saved.language : undefined,
      scheme: ['light', 'dark'].includes(saved.scheme) ? saved.scheme : undefined,
    };
  } catch {
    return {};
  }
}

type Settings = { choices: Choices; language: Language; change: (choices: Choices) => void };
const SettingsContext = createContext<Settings | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [choices, setChoices] = useState<Choices | null>(null);
  const system = useLocales().map((locale) => locale.languageCode).find(isLanguage);

  useEffect(() => {
    loadChoices().then((loaded) => {
      // Native parts, such as the keyboard and the tab bar, follow this too.
      // Without 'auto', Android misses system changes while the app is open.
      Appearance.setColorScheme(loaded.scheme ?? 'auto');
      setChoices(loaded);
    });
  }, []);

  if (!choices) return null;

  const change = (changed: Choices) => {
    const next = { ...choices, ...changed };
    setChoices(next);
    if ('scheme' in changed) Appearance.setColorScheme(next.scheme ?? 'auto');
    AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(next)).catch(console.warn);
  };

  return (
    <SettingsContext.Provider
      value={{ choices, language: choices.language ?? system ?? 'az', change }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const settings = useContext(SettingsContext);
  if (!settings) throw new Error('useSettings must be used inside SettingsProvider');
  return settings;
}

/** The interface texts, and a function that picks the right translation of recipe data. */
export function useStrings() {
  const { language } = useSettings();
  return { t: strings[language], local: localizers[language], language };
}

type Localizer = <T>(value: Localized<T>) => T;
const localizer =
  (language: Language): Localizer =>
  (value) =>
    value[language] ?? value.az;
const localizers = { az: localizer('az'), en: localizer('en'), ru: localizer('ru') };
