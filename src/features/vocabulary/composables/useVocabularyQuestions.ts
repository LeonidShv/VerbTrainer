import { computed } from 'vue'
import type { Question } from '@/features/vocabulary/components/ChooseAnswer.vue'
import { AVAILABLE_LANGUAGES, DEFAULT_LANGUAGE, type AvailableLanguage } from '@/shared/constants'

interface Verb {
  infinitive: string
  translation: { [key: string]: string }
  wrongTranslations: { [key: string]: string[] }
}

function isValidLanguage(lang: string): lang is AvailableLanguage {
  return lang in AVAILABLE_LANGUAGES
}

export function useVocabularyQuestions(verbs: Verb[], lang: string = DEFAULT_LANGUAGE) {
  const validLang = isValidLanguage(lang) ? lang : DEFAULT_LANGUAGE

  const questions = computed<Question[]>(() =>
    verbs.map((verb) => {
      const correctAnswer = verb.translation[validLang]
      const answers = [
        correctAnswer,
        ...verb.wrongTranslations[validLang],
      ]

      return {
        text: `Какой правильный перевод глагола "${verb.infinitive}"?`,
        answers,
        correctAnswerId: correctAnswer,
      }
    }),
  )

  return {
    questions,
  }
}
