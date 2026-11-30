/* eslint-disable @typescript-eslint/no-explicit-any */
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCounterStore } from '../store/counter'
import { useVocabularyQuestions } from '@/features/vocabulary/composables/useVocabularyQuestions.ts'
import { verbsMock, verbsEdgeCaseMock } from '@/features/vocabulary/__tests__/verbsMock'

describe('useCounterStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('starts with a count of zero', () => {
    const counter = useCounterStore()

    expect(counter.count).toBe(0)
  })

  it('increments the count', () => {
    const counter = useCounterStore()
    counter.increment()

    expect(counter.count).toBe(1)
  })
})

describe('useVocabularyQuestions', () => {
  it('generates correct question object for single verb with ru language', () => {
    const mockVerb = verbsMock[0]
    const { questions } = useVocabularyQuestions([mockVerb], 'ru')
    const question = questions.value[0]

    expect(question.text).toBe(`Какой правильный перевод глагола "${mockVerb.infinitive}"?`)
    expect(question.correctAnswerId).toBe(mockVerb.translation.ru)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.ru, ...mockVerb.wrongTranslations.ru]),
    )
  })

  it('generates correct question object for single verb with en language', () => {
    const mockVerb = verbsMock[0]
    const { questions } = useVocabularyQuestions([mockVerb], 'en')
    const question = questions.value[0]

    expect(question.text).toBe(`Какой правильный перевод глагола "${mockVerb.infinitive}"?`)
    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('generates correct question objects for multiple verbs', () => {
    const verb1 = verbsMock[0]
    const verb2 = verbsMock[1]
    const { questions } = useVocabularyQuestions([verb1, verb2], 'ru')

    expect(questions.value).toHaveLength(2)

    // First verb
    expect(questions.value[0].text).toBe(`Какой правильный перевод глагола "${verb1.infinitive}"?`)
    expect(questions.value[0].correctAnswerId).toBe(verb1.translation.ru)
    expect(new Set(questions.value[0].answers)).toEqual(
      new Set([verb1.translation.ru, ...verb1.wrongTranslations.ru]),
    )

    // Second verb
    expect(questions.value[1].text).toBe(`Какой правильный перевод глагола "${verb2.infinitive}"?`)
    expect(questions.value[1].correctAnswerId).toBe(verb2.translation.ru)
    expect(new Set(questions.value[1].answers)).toEqual(
      new Set([verb2.translation.ru, ...verb2.wrongTranslations.ru]),
    )
  })

  it('defaults to English when invalid language is provided', () => {
    const mockVerb = verbsMock[0]
    const { questions } = useVocabularyQuestions([mockVerb], 'invalid-lang')
    const question = questions.value[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })
})

describe('useVocabularyQuestions - Edge Cases', () => {
  it('defaults to English when language null', () => {
    const mockVerb = verbsEdgeCaseMock.missingLanguageKey
    const { questions } = useVocabularyQuestions([mockVerb as any], null)
    const question = questions.value[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language undefined', () => {
    const mockVerb = verbsEdgeCaseMock.missingLanguageKey
    const { questions } = useVocabularyQuestions([mockVerb as any], undefined)
    const question = questions.value[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language is null', () => {
    const mockVerb = verbsMock[0]
    const { questions } = useVocabularyQuestions([mockVerb], null as any)
    const question = questions.value[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language is empty string', () => {
    const mockVerb = verbsMock[0]
    const { questions } = useVocabularyQuestions([mockVerb], '')
    const question = questions.value[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language is only whitespace', () => {
    const mockVerb = verbsMock[0]
    const { questions } = useVocabularyQuestions([mockVerb], '   ')
    const question = questions.value[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('handles language with leading/trailing whitespace and converts to lowercase', () => {
    const mockVerb = verbsMock[0]
    const { questions } = useVocabularyQuestions([mockVerb], '  ru  ')
    const question = questions.value[0]

    // Should trim and find 'ru'
    expect(question.correctAnswerId).toBe(mockVerb.translation.ru)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.ru, ...mockVerb.wrongTranslations.ru]),
    )
  })

  it('handles language in uppercase and converts to lowercase', () => {
    const mockVerb = verbsMock[0]
    const { questions } = useVocabularyQuestions([mockVerb], 'RU')
    const question = questions.value[0]

    // Should convert to lowercase and find 'ru'
    expect(question.correctAnswerId).toBe(mockVerb.translation.ru)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.ru, ...mockVerb.wrongTranslations.ru]),
    )
  })

  it('defaults to English when language is invalid string', () => {
    const mockVerb = verbsMock[0]
    const { questions } = useVocabularyQuestions([mockVerb], 'fr')
    const question = questions.value[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language is number', () => {
    const mockVerb = verbsMock[0]
    const { questions } = useVocabularyQuestions([mockVerb], 123 as any)
    const question = questions.value[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language is boolean true', () => {
    const mockVerb = verbsMock[0]
    const { questions } = useVocabularyQuestions([mockVerb], true as any)
    const question = questions.value[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language is boolean false', () => {
    const mockVerb = verbsMock[0]
    const { questions } = useVocabularyQuestions([mockVerb], false as any)
    const question = questions.value[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language is object', () => {
    const mockVerb = verbsMock[0]
    const { questions } = useVocabularyQuestions([mockVerb], {} as any)
    const question = questions.value[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language is array', () => {
    const mockVerb = verbsMock[0]
    const { questions } = useVocabularyQuestions([mockVerb], [] as any)
    const question = questions.value[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })
})
