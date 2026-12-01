/* eslint-disable @typescript-eslint/no-explicit-any */
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import { describe, expect, it } from 'vitest'
import {
  getVocabularyQuestions,
  getVocabularyByLesson,
  _getTotalLessons,
  shuffleArray,
} from '@/features/vocabulary/helpers'
import { verbsMock, verbsEdgeCaseMock } from '@/shared/constants/testsVerbsMock.ts'

describe('getVocabularyQuestions', () => {
  it('generates correct question object for single verb with ru language', () => {
    const mockVerb = verbsMock[0]
    const questions = getVocabularyQuestions([mockVerb], 'ru')
    const question = questions[0]

    expect(question.text).toBe(`Какой правильный перевод глагола "${mockVerb.infinitive}"?`)
    expect(question.correctAnswerId).toBe(mockVerb.translation.ru)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.ru, ...mockVerb.wrongTranslations.ru]),
    )
  })

  it('generates correct question object for single verb with en language', () => {
    const mockVerb = verbsMock[0]
    const questions = getVocabularyQuestions([mockVerb], 'en')
    const question = questions[0]

    expect(question.text).toBe(`Какой правильный перевод глагола "${mockVerb.infinitive}"?`)
    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('generates correct question objects for multiple verbs', () => {
    const verb1 = verbsMock[0]
    const verb2 = verbsMock[1]
    const questions = getVocabularyQuestions([verb1, verb2], 'ru')

    expect(questions).toHaveLength(2)

    expect(questions[0].text).toBe(`Какой правильный перевод глагола "${verb1.infinitive}"?`)
    expect(questions[0].correctAnswerId).toBe(verb1.translation.ru)
    expect(new Set(questions[0].answers)).toEqual(
      new Set([verb1.translation.ru, ...verb1.wrongTranslations.ru]),
    )

    expect(questions[1].text).toBe(`Какой правильный перевод глагола "${verb2.infinitive}"?`)
    expect(questions[1].correctAnswerId).toBe(verb2.translation.ru)
    expect(new Set(questions[1].answers)).toEqual(
      new Set([verb2.translation.ru, ...verb2.wrongTranslations.ru]),
    )
  })

  it('defaults to English when invalid language is provided', () => {
    const mockVerb = verbsMock[0]
    const questions = getVocabularyQuestions([mockVerb], 'invalid-lang')
    const question = questions[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })
})

describe('getVocabularyQuestions - Edge Cases', () => {
  it('defaults to English when language null', () => {
    const mockVerb = verbsEdgeCaseMock.missingLanguageKey
    const questions = getVocabularyQuestions([mockVerb as any], null)
    const question = questions[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language undefined', () => {
    const mockVerb = verbsEdgeCaseMock.missingLanguageKey
    const questions = getVocabularyQuestions([mockVerb as any], undefined)
    const question = questions[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language is null', () => {
    const mockVerb = verbsMock[0]
    const questions = getVocabularyQuestions([mockVerb], null as any)
    const question = questions[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language is empty string', () => {
    const mockVerb = verbsMock[0]
    const questions = getVocabularyQuestions([mockVerb], '')
    const question = questions[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language is only whitespace', () => {
    const mockVerb = verbsMock[0]
    const questions = getVocabularyQuestions([mockVerb], '   ')
    const question = questions[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('handles language with leading/trailing whitespace and converts to lowercase', () => {
    const mockVerb = verbsMock[0]
    const questions = getVocabularyQuestions([mockVerb], '  ru  ')
    const question = questions[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.ru)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.ru, ...mockVerb.wrongTranslations.ru]),
    )
  })

  it('handles language in uppercase and converts to lowercase', () => {
    const mockVerb = verbsMock[0]
    const questions = getVocabularyQuestions([mockVerb], 'RU')
    const question = questions[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.ru)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.ru, ...mockVerb.wrongTranslations.ru]),
    )
  })

  it('defaults to English when language is invalid string', () => {
    const mockVerb = verbsMock[0]
    const questions = getVocabularyQuestions([mockVerb], 'fr')
    const question = questions[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language is number', () => {
    const mockVerb = verbsMock[0]
    const questions = getVocabularyQuestions([mockVerb], 123 as any)
    const question = questions[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language is boolean true', () => {
    const mockVerb = verbsMock[0]
    const questions = getVocabularyQuestions([mockVerb], true as any)
    const question = questions[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language is boolean false', () => {
    const mockVerb = verbsMock[0]
    const questions = getVocabularyQuestions([mockVerb], false as any)
    const question = questions[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language is object', () => {
    const mockVerb = verbsMock[0]
    const questions = getVocabularyQuestions([mockVerb], {} as any)
    const question = questions[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })

  it('defaults to English when language is array', () => {
    const mockVerb = verbsMock[0]
    const questions = getVocabularyQuestions([mockVerb], [] as any)
    const question = questions[0]

    expect(question.correctAnswerId).toBe(mockVerb.translation.en)
    expect(new Set(question.answers)).toEqual(
      new Set([mockVerb.translation.en, ...mockVerb.wrongTranslations.en]),
    )
  })
})

describe('getVocabularyByLesson', () => {
  it('returns first 10 items for lesson 1', () => {
    const items = Array.from({ length: 83 }, (_, i) => i + 1)
    const lesson1 = getVocabularyByLesson(items, 1)

    expect(lesson1).toHaveLength(10)
    expect(lesson1).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
  })

  it('returns second 10 items for lesson 2', () => {
    const items = Array.from({ length: 83 }, (_, i) => i + 1)
    const lesson2 = getVocabularyByLesson(items, 2)

    expect(lesson2).toHaveLength(10)
    expect(lesson2).toEqual([11, 12, 13, 14, 15, 16, 17, 18, 19, 20])
  })

  it('returns remaining items for last lesson', () => {
    const items = Array.from({ length: 83 }, (_, i) => i + 1)
    const lesson9 = getVocabularyByLesson(items, 9)

    expect(lesson9).toHaveLength(3)
    expect(lesson9).toEqual([81, 82, 83])
  })

  it('returns empty array for lesson beyond available lessons', () => {
    const items = Array.from({ length: 83 }, (_, i) => i + 1)
    const lesson10 = getVocabularyByLesson(items, 10)

    expect(lesson10).toEqual([])
  })

  it('returns first lesson when lesson number is 0 or negative', () => {
    const items = Array.from({ length: 83 }, (_, i) => i + 1)

    expect(getVocabularyByLesson(items, 0)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
    expect(getVocabularyByLesson(items, -1)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
  })
})

describe('shuffleArray - Edge Cases', () => {
  it('returns empty array when given empty array', () => {
    const result = shuffleArray([])
    expect(result).toEqual([])
    expect(result).toHaveLength(0)
  })

  it('returns single element in an array when given array with 1 element', () => {
    const input = [42]
    const result = shuffleArray(input)
    expect(result).toEqual([42])
    expect(result).toHaveLength(1)
  })

  it('returns array with 2 elements (may be shuffled)', () => {
    const input = [1, 2]
    const result = shuffleArray(input)
    expect(result).toHaveLength(2)
    expect(new Set(result)).toEqual(new Set([1, 2]))
  })

  it('contains all original elements after shuffling multiple elements', () => {
    const input = [1, 2, 3, 4, 5]
    const result = shuffleArray(input)
    expect(result).toHaveLength(input.length)
    expect(new Set(result)).toEqual(new Set(input))
  })

  it('does not mutate the original array', () => {
    const input = [1, 2, 3, 4, 5]
    const originalCopy = [...input]
    shuffleArray(input)
    expect(input).toEqual(originalCopy)
  })

  it('preserves all elements in correct quantities with multiple identical elements', () => {
    const input = [1, 1, 2, 2, 3]
    const result = shuffleArray(input)
    expect(result.sort()).toEqual([1, 1, 2, 2, 3])
  })

  it('handles array of strings without errors', () => {
    const input = ['apple', 'banana', 'cherry', 'date']
    const result = shuffleArray(input)
    expect(result).toHaveLength(input.length)
    expect(new Set(result)).toEqual(new Set(input))
  })

  it('handles array of numbers without errors', () => {
    const input = [10, 20, 30, 40, 50]
    const result = shuffleArray(input)
    expect(result).toHaveLength(input.length)
    expect(new Set(result)).toEqual(new Set(input))
  })

  it('handles array of objects without errors', () => {
    const input = [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
      { id: 3, name: 'Charlie' },
    ]
    const result = shuffleArray(input)
    expect(result).toHaveLength(input.length)
    expect(result).toEqual(expect.arrayContaining(input))
  })

  it('handles array of verb objects (from mock data) without errors', () => {
    const input = verbsMock.slice(0, 3)
    const result = shuffleArray(input)
    expect(result).toHaveLength(input.length)
    expect(result).toEqual(expect.arrayContaining(input))
  })

  it('handles mixed type array without errors', () => {
    const input = [1, 'two', 3, true, null]
    const result = shuffleArray(input)
    expect(result).toHaveLength(input.length)
    expect(new Set(result)).toEqual(new Set(input))
  })

  it('returns a new array instance, not the same reference', () => {
    const input = [1, 2, 3]
    const result = shuffleArray(input)
    expect(result).not.toBe(input)
  })

  it('handles large arrays without errors', () => {
    const input = Array.from({ length: 1000 }, (_, i) => i)
    const result = shuffleArray(input)
    expect(result).toHaveLength(1000)
    expect(new Set(result)).toEqual(new Set(input))
  })

  it('handles array with undefined elements', () => {
    const input = [1, undefined, 3]
    const result = shuffleArray(input)
    expect(result).toHaveLength(3)
    expect(result).toContainEqual(undefined)
  })

  it('handles array with duplicate objects (by reference)', () => {
    const obj = { value: 1 }
    const input = [obj, obj, { value: 1 }]
    const result = shuffleArray(input)
    expect(result).toHaveLength(3)
    expect(result[0]).toBe(obj)
    expect(result[1]).toBe(obj)
  })
})
