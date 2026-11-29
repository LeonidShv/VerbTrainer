export const AVAILABLE_LANGUAGES = {
  ru: 'Russian',
  uk: 'Ukrainian',
  en: 'English',
} as const

export type AvailableLanguage = keyof typeof AVAILABLE_LANGUAGES

export const DEFAULT_LANGUAGE: AvailableLanguage = 'en'
