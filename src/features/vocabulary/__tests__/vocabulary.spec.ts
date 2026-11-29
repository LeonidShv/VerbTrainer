import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCounterStore } from '../store/counter'
import { useVocabularyQuestions } from '@/features/vocabulary/composables/useVocabularyQuestions.ts'
import { verbsMock } from '@/features/vocabulary/__tests__/verbsMock'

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
  it('returns questions computed property', () => {
    const { questions } = useVocabularyQuestions(verbsMock, 'ru')
    expect(questions).toBeDefined()
  })

  it('creates correct number of questions from verbs', () => {
    const { questions } = useVocabularyQuestions(verbsMock, 'ru')
    expect(questions.value).toHaveLength(verbsMock.length)
  })
})
