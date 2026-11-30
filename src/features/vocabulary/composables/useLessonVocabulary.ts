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
