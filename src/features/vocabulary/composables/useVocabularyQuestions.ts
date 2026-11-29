import { computed } from 'vue'
import type { Question } from '@/features/vocabulary/components/ChooseAnswer.vue'

interface Verb {
  infinitive: string
  translation: { [key: string]: string }
  wrongTranslations: { [key: string]: string[] }
}

export function useVocabularyQuestions(verbs: Verb[], lang: string = 'ru') {
  const questions = computed<Question[]>(() =>
    verbs.map((verb) => {
      const correctAnswer = verb.translation[lang]
      const answers = [
        correctAnswer,
        ...verb.wrongTranslations[lang],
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
