import { computed } from 'vue'
import type { Question } from '@/features/vocabulary/components/ChooseAnswer.vue'
import { AVAILABLE_LANGUAGES, DEFAULT_LANGUAGE, type AvailableLanguage } from '@/shared/constants'

interface Verb {
  infinitive: string
  translation: { [key: string]: string }
  wrongTranslations: { [key: string]: string[] }
}

function isValidLanguage(lang: any): lang is AvailableLanguage {
  if (typeof lang !== 'string') return false
  
  const trimmedLang = lang.trim().toLowerCase() as any
  const validLanguages = Object.keys(AVAILABLE_LANGUAGES) as AvailableLanguage[]
  return validLanguages.includes(trimmedLang)
}

export function useVocabularyQuestions(verbs: Verb[], lang: any = DEFAULT_LANGUAGE) {
  let validLang: AvailableLanguage
  
  if (typeof lang === 'string') {
    const trimmedAndLowered = lang.trim().toLowerCase() as any
    const validLanguages = Object.keys(AVAILABLE_LANGUAGES) as AvailableLanguage[]
    validLang = validLanguages.includes(trimmedAndLowered) ? trimmedAndLowered : DEFAULT_LANGUAGE
  } else {
    validLang = DEFAULT_LANGUAGE
  }

  const questions = computed<Question[]>(() =>
    verbs.map((verb) => {
      const correctAnswer = verb.translation[validLang]?.trim()
      const wrongAnswers =
        verb.wrongTranslations[validLang]?.filter((answer) => answer && answer.trim()) ?? []

      const answers = correctAnswer ? [correctAnswer, ...wrongAnswers] : wrongAnswers

      return {
        text: `Какой правильный перевод глагола "${verb.infinitive}"?`,
        answers,
        correctAnswerId: correctAnswer || '',
      }
    }),
  )

  return {
    questions,
  }
}
