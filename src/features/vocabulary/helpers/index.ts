import type { Question } from '@/features/vocabulary/components/ChooseAnswer.vue'
import { AVAILABLE_LANGUAGES, DEFAULT_LANGUAGE, type AvailableLanguage } from '@/shared/constants'

interface Verb {
  infinitive: string
  translation: { [key: string]: string }
  wrongTranslations: { [key: string]: string[] }
  perfect?: string
  wrongPerfect?: string[]
}

export function shuffleArray<T>(array: T[]): T[] {
  if (!Array.isArray(array)) return []
  if (array.length <= 1) return [...array]

  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = shuffled[i]!
    shuffled[i] = shuffled[j]!
    shuffled[j] = temp
  }
  return shuffled
}

export function getVocabularyQuestions(
  verbs: Verb[],
  lang: unknown = DEFAULT_LANGUAGE,
  translationQuestionStart: string,
): Question[] {
  // TODO: dry #1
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
    const shuffledAnswers = shuffleArray(answers)

    return {
      text: `${translationQuestionStart} <b>"${verb.infinitive}"</b>?`,
      answers: shuffledAnswers,
      correctAnswerId: correctAnswer || '',
      infinitive: verb.infinitive || '',
      perfect: verb.perfect || '',
    }
  })
}

export function getPerfectFormQuestions(
  verbs: Verb[],
  perfectFormQuestionStart: string,
): Question[] {
  // TODO: dry #1
  return verbs.map((verb) => {
    const correctAnswer = verb.perfect?.trim()
    const wrongAnswers = verb.wrongPerfect?.filter((answer) => answer && answer.trim()) ?? []

    const answers = correctAnswer ? [correctAnswer, ...wrongAnswers] : wrongAnswers
    const shuffledAnswers = shuffleArray(answers)

    return {
      text: `${perfectFormQuestionStart} <b>"${verb.infinitive}"</b>`,
      answers: shuffledAnswers,
      correctAnswerId: correctAnswer || '',
      infinitive: verb.infinitive || '',
      perfect: verb.perfect || '',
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
