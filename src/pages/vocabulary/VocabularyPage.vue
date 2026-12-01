<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import VocabularyFeature from '@/features/vocabulary/VocabularyFeature.vue'
import { verbsA1 } from '@/shared/constants/verbsA1.ts'

const route = useRoute()
const { t } = useI18n()

const ITEMS_PER_LESSON = 10

const lessonTitle = computed(() => {
  const lessonNum = route.params.lesson ? Number(route.params.lesson) : 1
  const startIndex = (lessonNum - 1) * ITEMS_PER_LESSON
  const endIndex = Math.min(startIndex + ITEMS_PER_LESSON, verbsA1.length)

  return t('vocabulary.lessonTitle', {
    lessonNum,
    startIndex: startIndex + 1,
    endIndex,
  })
})
</script>

<template>
  <h2>{{ lessonTitle }}</h2>
  <VocabularyFeature />
</template>
