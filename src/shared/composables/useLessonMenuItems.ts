import { computed } from 'vue'
import type { MenuItem } from '@/shared/components/navigation/VMenu.vue'

const ITEMS_PER_LESSON = 10

export function useLessonMenuItems<T>(vocabularyList: T[]) {
  const lessonMenuItems = computed<MenuItem[]>(() => {
    const totalLessons = Math.ceil(vocabularyList.length / ITEMS_PER_LESSON)
    const items: MenuItem[] = []

    for (let lessonNum = 1; lessonNum <= totalLessons; lessonNum++) {
      const startIndex = (lessonNum - 1) * ITEMS_PER_LESSON
      const endIndex = Math.min(startIndex + ITEMS_PER_LESSON, vocabularyList.length)

      items.push({
        index: `1-${lessonNum}`,
        label: `Урок ${lessonNum} (${startIndex + 1} - ${endIndex})`,
        link: `/unregel-verben-a1/${lessonNum}`,
      })
    }

    return items
  })

  return {
    lessonMenuItems,
  }
}
