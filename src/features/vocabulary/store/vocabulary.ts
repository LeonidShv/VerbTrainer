import { ref } from 'vue'
import { defineStore } from 'pinia'

export interface WrongAnswer {
  question: string
  userAnswer: string
  correctAnswer: string
}

type ExerciseType = 'translation' | 'perfect'

interface ExerciseResult {
  wrongAnswers: Record<ExerciseType, WrongAnswer[]>
  correctCount: Record<ExerciseType, number>
}

export const useVocabularyStore = defineStore('vocabulary', () => {
  const wrongAnswers = ref<Record<ExerciseType, WrongAnswer[]>>({
    translation: [],
    perfect: [],
  })

  const correctCount = ref<Record<ExerciseType, number>>({
    translation: 0,
    perfect: 0,
  })

  const exerciseHistory = ref<Map<string, ExerciseResult>>(new Map())

  const addWrongAnswer = (type: ExerciseType, answer: WrongAnswer) => {
    wrongAnswers.value[type].push(answer)
  }

  const incrementCorrectCount = (type: ExerciseType) => {
    correctCount.value[type]++
  }

  const clearResults = (type: ExerciseType) => {
    wrongAnswers.value[type] = []
    correctCount.value[type] = 0
  }

  const clearAllResults = () => {
    wrongAnswers.value = { translation: [], perfect: [] }
    correctCount.value = { translation: 0, perfect: 0 }
  }

  return {
    // State
    wrongAnswers,
    correctCount,
    exerciseHistory,
    // Actions
    addWrongAnswer,
    incrementCorrectCount,
    clearResults,
    clearAllResults,
  }
})
