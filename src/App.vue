<template>
  <div class="app">
    <aside class="app-sidebar">
      <VNavigation :items="menuItems" />
    </aside>
    <main class="app-content">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import { Location, Menu as IconMenu, Document, Setting } from '@element-plus/icons-vue'
import VNavigation from '@/shared/components/navigation/VNavigation.vue'
import { verbsA1 } from '@/shared/constants/verbsA1.ts'
import type { MenuItem } from '@/shared/components/navigation/VMenu.vue'

const ITEMS_PER_LESSON = 10

function generateLessonMenuItems(vocabularyList: typeof verbsA1): MenuItem[] {
  const totalLessons = Math.ceil(vocabularyList.length / ITEMS_PER_LESSON)
  const lessonItems: MenuItem[] = []

  for (let lessonNum = 1; lessonNum <= totalLessons; lessonNum++) {
    const startIndex = (lessonNum - 1) * ITEMS_PER_LESSON
    const endIndex = Math.min(startIndex + ITEMS_PER_LESSON, vocabularyList.length)
    const itemCount = endIndex - startIndex

    lessonItems.push({
      index: `1-${lessonNum}`,
      label: `Урок ${lessonNum} (${itemCount} слов)`,
      link: `/unregel-verben-a1/${lessonNum}`,
    })
  }

  return lessonItems
}

const menuItems: MenuItem[] = [
  {
    index: '1',
    label: 'Unregel Verben - A1',
    icon: Location,
    children: [
      {
        index: 'lessons',
        children: generateLessonMenuItems(verbsA1),
      },
    ],
  },
  {
    index: '2',
    label: 'Artikles - A1',
    icon: IconMenu,
    disabled: true,
  },
]
</script>

<style scoped>
.app {
  display: flex;
  min-height: 100vh;
}

.app-sidebar {
  overflow: hidden;
}

.app-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}
</style>
