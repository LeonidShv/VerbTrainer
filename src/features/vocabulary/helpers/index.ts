import type { Question } from '@/features/vocabulary/components/ChooseAnswer.vue'
import { AVAILABLE_LANGUAGES, DEFAULT_LANGUAGE, type AvailableLanguage } from '@/shared/constants'

interface Verb {
  infinitive: string
  translation: { [key: string]: string }
  wrongTranslations: { [key: string]: string[] }
}

export function getVocabularyQuestions(
  verbs: Verb[],
  lang: unknown = DEFAULT_LANGUAGE,
): Question[] {
  let validLang: AvailableLanguage

  if (typeof lang === 'string') {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const trimmedAndLowered = lang.trim().toLowerCase() as any
    const validLanguages = Object.keys(AVAILABLE_LANGUAGES) as AvailableLanguage[]
    validLang = validLanguages.includes(trimmedAndLowered) ? trimmedAndLowered : DEFAULT_LANGUAGE
  } else {
    validLang = DEFAULT_LANGUAGE
  }

  return verbs.map((verb) => {
    const correctAnswer = verb.translation[validLang]?.trim()
    const wrongAnswers =
      verb.wrongTranslations[validLang]?.filter((answer) => answer && answer.trim()) ?? []

    const answers = correctAnswer ? [correctAnswer, ...wrongAnswers] : wrongAnswers

    return {
      text: `Какой правильный перевод глагола "${verb.infinitive}"?`,
      answers,
      correctAnswerId: correctAnswer || '',
    }
  })
}

const ITEMS_PER_LESSON = 10

export function getVocabularyByLesson<T>(vocabularyList: T[], lessonNumber: number): T[] {
  const lesson = Math.max(1, lessonNumber)
  const startIndex = (lesson - 1) * ITEMS_PER_LESSON
  const endIndex = startIndex + ITEMS_PER_LESSON

  if (startIndex >= vocabularyList.length) {
    return []
  }

  return vocabularyList.slice(startIndex, endIndex)
}

// export function getTotalLessons(vocabularyListLength: number): number {
//   return Math.ceil(vocabularyListLength / ITEMS_PER_LESSON)
// }
